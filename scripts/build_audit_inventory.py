#!/usr/bin/env python3
"""Inventaire structurel reproductible ; aucune certification philologique."""
import json, csv, re, hashlib
from pathlib import Path
from collections import Counter
ROOT=Path(__file__).resolve().parents[1]
DOC=ROOT/'docs'
OUT=ROOT/'audit'
OUT.mkdir(exist_ok=True)
assets=json.loads((DOC/'offline-assets.json').read_text())
fr_paths=sorted(DOC.glob('data/lex-fr-*.json'))
src_paths=sorted(DOC.glob('data/lex-*.json'))
src_paths=[p for p in src_paths if re.fullmatch(r'lex-[GH]\d+\.json',p.name)]
fr_paths=[p for p in fr_paths if re.fullmatch(r'lex-fr-[GH]\d+\.json',p.name)]
def load(paths):
    result={}
    for p in paths:
        for k, v in json.loads(p.read_text()).items():
            if k in result: raise ValueError('Duplicate ID across files: '+k)
            result[k]=(p.name,v)
    return result
src,fr=load(src_paths),load(fr_paths)
overlay=json.loads((DOC/'data/french-audit-corrections.json').read_text())
rows=[]; counts=Counter(); candidates=[]; repetitive=[]
for key in sorted(src.keys()|fr.keys(),key=lambda k:(k[0],int(k[1:]))):
    sf,sv=src.get(key,('',[])); ff,fv=fr.get(key,('',[]))
    for i in range(max(len(sv),len(fv))):
        s=sv[i] if i<len(sv) else {}; f=fv[i] if i<len(fv) else {}
        f={**f, **overlay.get(key,{})} if f else f
        issues=[]
        if not s or not f: issues.append('missing_variant')
        if s.get('variant')!=f.get('variant'): issues.append('variant_mismatch')
        for field in ('lemma','trans','gloss','definition'):
            if not str(s.get(field) or '').strip(): issues.append('source_'+field)
        for field in ('gloss_fr','summary_fr','definition_fr'):
            if not str(f.get(field) or '').strip(): issues.append(field)
        g=f.get('gloss_fr') or ''
        if g!=g.strip(): issues.append('gloss_whitespace')
        if len(g)>60: issues.append('gloss_length')
        if f.get('definition_fr') and f.get('definition_fr')==f.get('summary_fr'): issues.append('definition_equals_summary')
        if re.search(r"c'est une bonne idée|ordre du jour|c'est pas vrai|dévastater", str(f.get('definition_fr',''))+' '+g,re.I): issues.append('known_bad_phrase')
        counts.update(issues)
        if 'definition_equals_summary' in issues:
            repetitive.append(dict(strong=key,index=i,variant=s.get('variant'),lemma=s.get('lemma'),source_gloss=s.get('gloss'),source_definition=s.get('definition'),gloss_fr=g,definition_fr=f.get('definition_fr'),french_file=ff))
        if 'known_bad_phrase' in issues or 'source_lemma' in issues:
            candidates.append(dict(strong=key,index=i,variant=s.get('variant'),source_gloss=s.get('gloss'),source_definition=s.get('definition'),gloss_fr=g,definition_fr=f.get('definition_fr'),issues=issues))
        rows.append(dict(strong=key,index=i,variant=s.get('variant',''),lemma=s.get('lemma',''),trans=s.get('trans',''),gloss_source=s.get('gloss',''),gloss_fr=g,summary_fr=f.get('summary_fr',''),summary_method=f.get('summary_method',''),source_file=sf,french_file=ff,structural_issues=';'.join(issues),source_digest=hashlib.sha256(json.dumps(s,sort_keys=True,ensure_ascii=False).encode()).hexdigest(),french_digest=hashlib.sha256(json.dumps(f,sort_keys=True,ensure_ascii=False).encode()).hexdigest(),alignment_status='a_verifier',transcription_status='a_verifier',brief_status='a_verifier',translation_status='a_verifier',definition_status='a_verifier',theology_status='a_verifier',evidence=''))
with (OUT/'inventory.csv').open('w',encoding='utf-8',newline='') as h:
    w=csv.DictWriter(h,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
report=dict(source_files=len(src_paths),french_files=len(fr_paths),source_variants=sum(len(v) for _,v in src.values()),french_variants=sum(len(v) for _,v in fr.values()),inventory_rows=len(rows),structural_issues=dict(counts),offline_assets=len(assets),missing_offline_files=[p.name for p in src_paths+fr_paths if './data/'+p.name not in assets],philological_validation=False)
(OUT/'inventory.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
(OUT/'candidates.json').write_text(json.dumps(candidates,ensure_ascii=False,indent=2)+'\n')
(OUT/'repetitive.json').write_text(json.dumps(repetitive,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(report,ensure_ascii=False,indent=2))
for item in [item for item in repetitive if item['strong'].startswith('H') or int(item['strong'][1:])>8471][:500]: print('REPETITIVE '+json.dumps(item,ensure_ascii=False))
for candidate in candidates: print('CANDIDATE '+json.dumps(candidate,ensure_ascii=False))
