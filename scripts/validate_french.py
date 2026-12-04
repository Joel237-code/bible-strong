"""Read-only structural validation; warnings are not semantic verdicts."""
import argparse
import hashlib
import json
import re
from collections import Counter
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument("--report", type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1] / "docs" / "data"
issues = []
keys = variants = 0
pattern = re.compile(r'[\u0370-\u03ff\u1f00-\u1fff\u0590-\u05ff]+|\b[GH]\d+\b')

def issue(level, kind, file, key=None, index=None, **details):
    issues.append(dict(level=level, kind=kind, file=file, strong=key,
                       index=index, **details))

paths = sorted(root.glob("lex-[GH]*.json"))
if not paths:
    raise SystemExit("No source lexicons found")
for path in paths:
    source = json.loads(path.read_text(encoding="utf-8"))
    target_path = root / path.name.replace("lex-", "lex-fr-")
    target = json.loads(target_path.read_text(encoding="utf-8")) if target_path.exists() else {}
    for key in sorted(set(target) - set(source)):
        issue("error", "extra_key", path.name, key)
    for key, entries in source.items():
        keys += 1
        translations = target.get(key, [])
        if len(entries) != len(translations):
            issue("error", "variant_count", path.name, key,
                  expected=len(entries), actual=len(translations))
        for index, e in enumerate(entries):
            variants += 1
            if index >= len(translations):
                continue
            f = translations[index]
            if f.get("variant") != e.get("variant"):
                issue("error", "variant_id", path.name, key, index)
            digest = hashlib.sha256(json.dumps(e, ensure_ascii=False, sort_keys=True).encode()).hexdigest()
            if f.get("source_sha256") != digest:
                issue("error", "source_hash", path.name, key, index)
            for field in ("gloss", "definition"):
                original = e.get(field, "")
                french = f.get(field + "_fr") or ""
                if original.strip() and not french.strip():
                    issue("error", "empty_translation", path.name, key, index, field=field)
                for token in sorted(set(pattern.findall(original))):
                    if token not in french:
                        issue("warning", "source_token_not_preserved", path.name, key, index,
                              field=field, token=token, original=original, french=french)
summary = dict(keys=keys, variants=variants,
               errors=sum(i["level"] == "error" for i in issues),
               warnings=sum(i["level"] == "warning" for i in issues),
               by_kind=dict(Counter(i["kind"] for i in issues)),
               flagged_variants=len({(i["file"], i["strong"], i["index"]) for i in issues if i["index"] is not None}),
               semantic_validation=False)
print(json.dumps(summary, ensure_ascii=False, indent=2))
if args.report:
    args.report.parent.mkdir(parents=True, exist_ok=True)
    args.report.write_text(json.dumps(dict(summary=summary, issues=issues), ensure_ascii=False, indent=2)+"\n", encoding="utf-8")
    print("Report:", args.report)
raise SystemExit(1 if summary["errors"] else 0)
