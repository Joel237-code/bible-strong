#!/usr/bin/env python3
"""Compare active lexicon data and Strong links against pinned references."""
import argparse
from collections import Counter, defaultdict
import csv
import gzip
import hashlib
import json
from pathlib import Path
import re
import unicodedata
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "docs" / "data"
AUDIT = ROOT / "audit"
SENSITIVE = {
    "G26", "G86", "G2316", "G3056", "G4151", "G4102", "G4982", "G5485",
    "H430", "H2617", "H3068", "H5315", "H6945", "H7307", "H7585",
}
OSIS = "{http://www.bibletechnologies.net/2003/OSIS/namespace}"
LINK_PREFIX = re.compile(r"^[GH]\d+$")
FRENCH_FIELDS = ("gloss_fr", "summary_fr", "definition_fr")


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def load(name):
    return read(DATA / f"{name}.json")


def canonical(value):
    return unicodedata.normalize("NFC", value)


def greek_key(value):
    return "".join(
        c for c in unicodedata.normalize("NFD", value.casefold())
        if not unicodedata.combining(c)
    )


def strong_key(value):
    return value[0] + str(int(value[1:]))


def order(value):
    return value[0], int(value[1:])


def lexicon(pattern):
    entries = {}
    for path in sorted(DATA.glob(pattern)):
        for strong, values in read(path).items():
            if strong in entries:
                raise ValueError(f"Identifiant dupliqué : {strong}")
            entries[strong] = values
    return entries


def load_upstream(tbesg, hebrew):
    upstream = {}
    for line in tbesg.read_text(encoding="utf-8-sig").splitlines():
        fields = line.split("\t")
        if len(fields) >= 8 and re.fullmatch(r"G\d+", fields[0]):
            upstream[strong_key(fields[0]), fields[1]] = tuple(fields[i] for i in (3, 4, 6))
    for node in ET.parse(hebrew).iter():
        if re.fullmatch(r"H\d+", node.get("ID", "")) and node.get("xlit"):
            upstream[strong_key(node.get("ID")), node.get("ID")] = (
                node.get("lemma", ""), node.get("xlit"), None
            )
    return upstream


def greek_references(directory, nt_books, ids_by_lemma):
    files = sorted(directory.glob("[0-9][0-9]-*-morphgnt.txt"))
    if len(files) != len(nt_books):
        raise ValueError("Le corpus MorphGNT doit comporter les 27 livres.")
    references = defaultdict(set)
    for book, path in zip(nt_books, files):
        for line in path.read_text(encoding="utf-8").splitlines():
            code, _, _, _, _, _, lemma = line.split()
            ref = f"{book}.{int(code[2:4])}.{int(code[4:6])}"
            references[ref].update(ids_by_lemma.get(greek_key(lemma), ()))
    return references


def hebrew_references(directory, ot_books):
    references = defaultdict(set)
    for book in ot_books:
        for verse in ET.parse(directory / f"{book}.xml").iter(f"{OSIS}verse"):
            ref = verse.get("osisID")
            if not ref:
                continue
            ids = references[ref]
            for word in verse.iter(f"{OSIS}w"):
                for item in word.get("lemma", "").split("/"):
                    match = re.match(r"^(\d+)(?:\s|$)", item.strip())
                    if match:
                        ids.add(f"H{int(match.group(1))}")
    return references


def evidence_records():
    """Only reuse editorial records with a locatable variant and text to compare."""
    for path in sorted(AUDIT.glob("*.json")):
        data = read(path)
        if isinstance(data, dict):
            rows = data.get("variantes", data.get("entrees", []))
        else:
            rows = data
        for row in rows:
            if not isinstance(row, dict):
                continue
            strong = row.get("strong")
            after = row.get("nouvelle_valeur") or row.get("après")
            if strong and isinstance(after, dict) and after.get("definition_fr"):
                yield path.name, row, after


def proof_index(source, french):
    matches = defaultdict(set)
    drift = set()
    corrected = set()
    for path, row, after in evidence_records():
        strong = row["strong"]
        variant = row.get("variante", row.get("variant"))
        indexes = [
            i for i, v in enumerate(source.get(strong, ()))
            if v.get("variant") == variant
        ]
        index = row.get("index")
        if isinstance(index, int):
            indexes = [i for i in indexes if i == index]
        if len(indexes) != 1:
            continue
        key = strong, indexes[0]
        active = french.get(strong, [])
        if key[1] >= len(active):
            continue
        if all(active[key[1]].get(f) == after[f] for f in FRENCH_FIELDS if f in after):
            matches[key].add(path)
            before = row.get("ancienne_valeur") or row.get("avant")
            if isinstance(before, dict) and any(f in before and f in after and before[f] != after[f] for f in FRENCH_FIELDS):
                corrected.add(key)
        else:
            drift.add(key)
    return matches, drift, corrected


def french_flags(active):
    gloss = active.get("gloss_fr", "")
    definition = active.get("definition_fr", "")
    issues = [f"champ_vide:{f}" for f in FRENCH_FIELDS if not active.get(f, "").strip()]
    if gloss != gloss.strip() or len(gloss) > 60:
        issues.append("longueur_ou_espaces_glose")
    if re.match(r"^(?:a |an |the |to |of )", gloss, re.I):
        issues.append("glose_fragment_anglais_possible")
    if definition and definition == active.get("summary_fr"):
        issues.append("definition_identique_au_resume")
    if re.search(r"qui voient|C['’]est vrai\.|grenier:—|Herdotus", definition, re.I):
        issues.append("definition_calque_possible")
    return issues


def verified_transliterations():
    approved = set()
    for path in sorted(AUDIT.glob("mission-translitterations*.json")):
        for row in read(path):
            approved.add((row["strong"], row["index"], row["variant"], row["lemma"], row["apres"]))
    return approved


def lsj_article_ids(directory):
    articles = {}
    for path in sorted(directory.glob("grc.lsj.perseus-eng*.xml")):
        articles[path.name] = set(re.findall(
            r'<entryFree\b[^>]*\bid="([^"]+)"', path.read_text(encoding="utf-8")
        ))
    if not articles:
        raise ValueError(f"Aucun article LSJ trouvé dans {directory}")
    return articles


def audit_variants(source, french, upstream, proofs, drift, lsj, batch_size, output):
    flags = Counter()
    levels = Counter()
    batches = []
    approved_trans = verified_transliterations()
    summary = Counter()
    with gzip.open(output / "variantes.jsonl.gz", "wt", encoding="utf-8") as handle:
        for strong in sorted(source.keys() | french.keys(), key=order):
            originals, translations = source.get(strong, []), french.get(strong, [])
            for i in range(max(len(originals), len(translations))):
                original = originals[i] if i < len(originals) else {}
                active = translations[i] if i < len(translations) else {}
                key = strong, i
                variant = original.get("variant")
                signals = french_flags(active)
                comparison = "source_externe_introuvable"
                if not original or not active or variant != active.get("variant"):
                    signals.append("variante_desalignee")
                if not original.get("lemma", "").strip():
                    signals.append("lemme_absent")
                if not original.get("trans", "").strip():
                    signals.append("translitteration_absente")
                if not original.get("gloss") or not original.get("definition"):
                    signals.append("champ_lexical_source_absent")
                source_hash = hashlib.sha256(
                    json.dumps(original, ensure_ascii=False, sort_keys=True).encode()
                ).hexdigest()
                if active.get("source_sha256") != source_hash:
                    signals.append("empreinte_source_divergente")
                reference = upstream.get((strong, variant))
                if reference:
                    comparison = "lemme_et_translitteration_concordants"
                    if canonical(reference[0]) != canonical(original.get("lemma", "")):
                        signals.append("lemme_differe_de_la_source")
                        comparison = "divergence"
                    if canonical(reference[1]) != canonical(original.get("trans", "")):
                        if (*key, variant, original.get("lemma"), original.get("trans")) in approved_trans:
                            summary["translitterations_divergentes_deja_documentees"] += 1
                            if comparison != "divergence":
                                comparison = "translitteration_adaptee_documentee"
                        else:
                            signals.append("translitteration_differe_de_la_source")
                            comparison = "divergence"
                    if reference[2] is not None and reference[2].strip() != original.get("gloss", "").strip():
                        signals.append("glose_source_divergente")
                    summary["variantes_trouvees_dans_source_externe"] += 1
                if greek_key(original.get("gloss", "")) == greek_key(active.get("gloss_fr", "")):
                    signals.append("glose_fr_identique_a_source")
                if key in drift and key not in proofs:
                    signals.append("redaction_historique_differente")
                for field in ("lexical_reference", "complement_lsj"):
                    citation = active.get(field) or {}
                    filename = citation.get("file") or citation.get("url", "").split("#", 1)[0].rsplit("/", 1)[-1]
                    if filename.startswith("grc.lsj.perseus-eng") and re.fullmatch(r"n\d+", str(citation.get("id"))):
                        if citation["id"] in lsj.get(filename, ()):
                            summary["references_lexicales_lsj_retrouvees"] += 1
                        else:
                            signals.append("article_lsj_introuvable")
                status = active.get("review_status")
                if status in ("ambigu", "bloqué", "à vérifier"):
                    signals.append("statut:" + status)
                if strong in SENSITIVE:
                    signals.append("terme_sensible_prioritaire")
                level = (
                    "difficile" if any(s.startswith(("statut:", "terme_sensible", "lemme_absent")) for s in signals)
                    else "a_trier" if signals or not reference
                    else "controle_structurel_sans_signalement"
                )
                n = summary["variantes_controlees_automatiquement"]
                if n % batch_size == 0:
                    batches.append({"lot": len(batches) + 1, "premiere": [strong, i], "variantes": 0, "signalees": 0})
                batch = batches[-1]
                batch["derniere"] = [strong, i]
                batch["variantes"] += 1
                batch["signalees"] += bool(signals or not reference)
                summary["variantes_controlees_automatiquement"] += 1
                summary["variantes_avec_signalement"] += bool(signals or not reference)
                summary["variantes_avec_redaction_documentee_reutilisable"] += bool(proofs.get(key))
                summary["variantes_au_statut_corrige"] += status == "corrigé"
                flags.update(signals)
                levels[level] += 1
                handle.write(json.dumps({
                    "strong": strong, "index": i, "variante": variant, "lot": batch["lot"],
                    "comparaison_externe": comparison, "priorite": level, "signaux": signals,
                    "registres_compatibles": sorted(proofs.get(key, ())),
                }, ensure_ascii=False) + "\n")
    return dict(summary), dict(flags), dict(levels), batches


def display_alignment_rules():
    js = (ROOT / "docs" / "app.js").read_text(encoding="utf-8")
    match = re.search(r"function applyAlignmentCorrections\(verse\)\{\s*const fixes=(\{.*?\});", js, re.S)
    if not match:
        raise ValueError("Bloc de corrections au rendu introuvable dans app.js.")
    return json.loads(match[1])


def displayed_links(items, rules):
    active = [list(item["strong"]) for item in items]
    for word, remove, add in rules:
        index = next((i for i, t in enumerate(items) if t["text"] == word), None)
        if index is None:
            index = next((i for i, t in enumerate(items) if word in t["text"]), None)
        if index is not None:
            ids = [v for v in active[index] if v not in remove]
            active[index] = list(dict.fromkeys([*ids, *add]))
    return active


def audit_links(books, source, greek, hebrew, output):
    observed = defaultdict(set)
    segments = defaultdict(lambda: defaultdict(list))
    counts = Counter()
    rules = display_alignment_rules()
    with gzip.open(output / "associations.csv.gz", "wt", encoding="utf-8", newline="") as stream:
        writer = csv.writer(stream)
        writer.writerow(("reference", "index_segment", "segment", "strong", "comparaison_au_verset", "signal", "presence"))
        for book in books:
            for verse in load(book):
                counts["versets_controles_automatiquement"] += 1
                ref = verse["ref"]
                counts["texte_concatene_divergent"] += "".join(t["text"] for t in verse["tokens"]) != verse["text"]
                display = displayed_links(verse["tokens"], rules.get(ref, ()))
                for i, item in enumerate(verse["tokens"]):
                    text = item["text"]
                    for strong in dict.fromkeys([*item["strong"], *display[i]]):
                        stored = strong in item["strong"]
                        shown = strong in display[i]
                        counts["associations_controlees_automatiquement"] += stored
                        counts["associations_effectives_controlees_automatiquement"] += shown
                        counts["associations_modifiees_au_rendu"] += stored != shown
                        if stored:
                            observed[strong].add(ref)
                        if shown:
                            segments[strong][ref].append(text)
                        reference = (greek if strong.startswith("G") else hebrew).get(ref)
                        if strong not in source or not LINK_PREFIX.fullmatch(strong):
                            label = "identifiant_introuvable_ou_invalide"
                        elif reference is None:
                            label = "reference_source_non_appariee"
                        elif strong in reference:
                            label = "lemme_ou_strong_present_dans_le_verset"
                        else:
                            label = "non_retrouve_a_reference_identique"
                        signal = "segment_vide" if not text.strip() else (
                            "ponctuation_seule" if not any(c.isalnum() for c in text) else ""
                        )
                        counts[f"{strong[:1]}:{label}"] += shown
                        if signal:
                            counts[signal] += shown
                        writer.writerow((ref, i, text, strong, label, signal, "brut_et_affiche" if stored and shown else "brut_seul" if stored else "affiche_seul"))
    concordance = load("concordance")
    counts["paires_verset_strong_divergentes"] = sum(
        len(observed[k] ^ set(concordance.get(k, []))) for k in observed.keys() | concordance.keys()
    )
    counts["references_dupliquees_concordance"] = sum(len(v) - len(set(v)) for v in concordance.values())
    return dict(counts), segments


def integral_count(source, french, segments):
    registry = read(AUDIT / "verification-integrale.json")
    valid = set()
    links = 0
    stale = []
    for row in registry["variantes"]:
        strong, index = row["strong"], row["index"]
        key = strong, index
        original = source[strong][index]
        active = french[strong][index]
        if (key in valid or original["variant"] != row["variante"]
                or canonical(original["lemma"]) != canonical(row["lemme"])
                or original["trans"] != row["transcription"]
                or active["gloss_fr"] != row["sens_bref"]
                or segments.get(strong, {}) != row["associations"]
                or not all(row.get(f) for f in ("francais_et_definition", "philologie_et_theologie"))
                or hashlib.sha256(active["definition_fr"].encode()).hexdigest() != row.get("definition_sha256")):
            stale.append(list(key))
        else:
            valid.add(key)
            links += sum(map(len, row["associations"].values()))
    return valid, links, stale


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for option in ("tbesg", "hebrew", "morphgnt", "wlc", "lsj", "output"):
        parser.add_argument("--" + option, type=Path, required=True)
    parser.add_argument("--batch-size", type=int, default=750, choices=range(500, 1001), metavar="500–1000")
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    source = lexicon("lex-[GH]*.json")
    french = lexicon("lex-fr-[GH]*.json")
    overlay = load("french-audit-corrections")
    # Same per-identifier overlay as the app.
    french = {k: [{**v, **overlay.get(k, {})} for v in rows] for k, rows in french.items()}
    books = [row["id"] for row in load("books")]
    ids_by_lemma = defaultdict(set)
    for strong, variants in source.items():
        if strong.startswith("G"):
            for row in variants:
                if row.get("lemma"):
                    ids_by_lemma[greek_key(row["lemma"])].add(strong)
    upstream = load_upstream(args.tbesg, args.hebrew)
    proofs, drift, corrected = proof_index(source, french)
    counts, flags, levels, batches = audit_variants(source, french, upstream, proofs, drift, lsj_article_ids(args.lsj), args.batch_size, args.output)
    greek = greek_references(args.morphgnt, books[39:], ids_by_lemma)
    hebrew = hebrew_references(args.wlc, books[:39])
    links, segments = audit_links(books, source, greek, hebrew, args.output)
    valid, contextual, stale = integral_count(source, french, segments)
    counts.update({
        "variantes_integralement_verifiees": len(valid),
        "variantes_francaises_corrigees_delta_documente": len(corrected),
        "variantes_examinees_semantiquement_preuve_active": len(set(proofs) | valid),
        "variantes_au_statut_ambigu": flags.get("statut:ambigu", 0),
        "variantes_au_statut_bloque": flags.get("statut:bloqué", 0),
        "associations_controlees_contextuellement_registre_integral": contextual,
    })
    report = {
        "compteurs": counts, "signaux_lexicaux": flags, "priorites": levels, "associations": links,
        "registres_integraux_a_reexaminer": stale, "lots": batches,
        "sources_fichiers_sha256": {
            name: hashlib.sha256(path.read_bytes()).hexdigest()
            for name, path in (("tbesg", args.tbesg), ("hebreu", args.hebrew))
        },
    }
    (args.output / "synthese.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({**counts, **links, "lots": len(batches)}, ensure_ascii=False, indent=2))
    if stale or links["paires_verset_strong_divergentes"] or links["texte_concatene_divergent"]:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
