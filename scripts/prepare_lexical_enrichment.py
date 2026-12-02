#!/usr/bin/env python3
"""Find exact Greek lemma matches in existing longer source entries; never auto-merge senses."""
import json, re, unicodedata
from pathlib import Path
from collections import defaultdict, Counter
root=Path(__file__).resolve().parents[1]
data=root/'docs/data'
def norm(s):
    return ''.join(c for c in unicodedata.normalize('NFD',s.casefold()) if not unicodedata.combining(c)).strip()
src={}
fr={}
for p in data.glob('lex-*.json'):
    if re.fullmatch(r'lex-[GH]\d+\.json',p.name): src.update(json.loads(p.read_text()))
    elif re.fullmatch(r'lex-fr-[GH]\d+\.json',p.name): fr.update(json.loads(p.read_text()))
overlay=json.loads((data/'french-audit-corrections.json').read_text())
idx=defaultdict(list)
for k,vs in src.items():
    for i,s in enumerate(vs):
        if s.get('lemma') and len(s.get('definition',''))>len(s.get('gloss',''))+30:
            idx[(k[0],norm(s['lemma']))].append((k,i,s))
rows=[]
for k,vs in src.items():
    for i,s in enumerate(vs):
        if i>=len(fr.get(k,[])): continue
        f={**fr[k][i],**overlay.get(k,{})}
        if not f.get('definition_fr') or f['definition_fr']!=f.get('summary_fr'): continue
        matches=[]
        for j,n,t in idx.get((k[0],norm(s.get('lemma',''))),[]):
            if (j,n)==(k,i): continue
            matches.append(dict(strong=j,index=n,lemma=t['lemma'],source_gloss=t.get('gloss'),source_definition=t.get('definition'),exact_spelling=t['lemma']==s.get('lemma')))
        rows.append(dict(strong=k,index=i,variant=s.get('variant'),lemma=s.get('lemma'),source_gloss=s.get('gloss'),french_gloss=f.get('gloss_fr'),candidates=matches,status='candidate_review' if matches else 'external_source_required'))
out=root/'audit'
out.mkdir(exist_ok=True)
(out/'enrichment-candidates.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2))
print(json.dumps(dict(total=len(rows),statuses=Counter(r['status'] for r in rows),modified=0,philological_validation=False),ensure_ascii=False))
for r in rows:
    if r['candidates']: print('ENRICHMENT '+json.dumps(r,ensure_ascii=False))
