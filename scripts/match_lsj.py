#!/usr/bin/env python3
"""Read-only comparison against Perseus LSJ. No automatic sense assignment."""
import json, sys, re, unicodedata, xml.etree.ElementTree as ET
from pathlib import Path
from collections import defaultdict, Counter
root=Path(__file__).resolve().parents[1]
def norm(s):
    return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if not unicodedata.combining(c)).replace('ς','σ').strip()
# Perseus P4 keys use Beta Code, not Unicode Greek.
beta=dict(zip('abgdezhqiklmncoprstufxyw','αβγδεζηθικλμνξοπρστυφχψω'))
def beta_norm(s):
    if not s or not s.isascii(): return norm(s)
    return ''.join(beta.get(ch,ch) for ch in re.sub(r'[^a-zA-Z]','',s).lower())
rows=json.loads((root/'audit/enrichment-candidates.json').read_text())
wanted={norm(r['lemma'] or '') for r in rows if r['strong'].startswith('G')}
idx=defaultdict(list)
files=list(Path(sys.argv[1]).rglob('grc.lsj.perseus-eng*.xml'))
if not files: raise RuntimeError('No LSJ XML files found')
def tag(e): return e.tag.split('}')[-1]
for p in files:
    for event,e in ET.iterparse(p,events=('end',)):
        if tag(e) not in ('entry','entryFree'): continue
        heads=[e.get('key','')]+[''.join(x.itertext()).strip() for x in e if tag(x) in ('orth','head')]
        keys={beta_norm(h) for h in heads if h} & wanted
        if keys:
            candidate=dict(file=p.name,id=e.get('{http://www.w3.org/XML/1998/namespace}id') or e.get('id'),heads=heads,reference='Perseus LSJ 1940',source_url='https://github.com/PerseusDL/lexica',license='CC BY-SA 4.0',excerpt=' '.join(' '.join(e.itertext()).split())[:1200])
            for k in keys: idx[k].append(candidate)
        e.clear()
for r in rows:
    r['lsj_candidates']=idx.get(norm(r['lemma'] or ''),[]) if r['strong'].startswith('G') else []
    r['lsj_status']='unique_candidate' if len(r['lsj_candidates'])==1 else 'ambiguous' if r['lsj_candidates'] else 'unmatched'
(root/'audit/lsj-matches.json').write_text(json.dumps(rows,ensure_ascii=False,indent=2))
print(json.dumps(dict(files=len(files),total=len(rows),statuses=Counter(r['lsj_status'] for r in rows),modified=0),ensure_ascii=False))

# Compact review queue in deterministic Strong order; evidence remains in artifact.
rows.sort(key=lambda r:(r['strong'][0],int(r['strong'][1:]),r['index']))
for status in ('unique_candidate','ambiguous','unmatched'):
    group=[r for r in rows if r['lsj_status']==status]
    (root/'audit'/('lsj-'+status+'.json')).write_text(json.dumps(group,ensure_ascii=False,indent=2))
for r in [r for r in rows if r['lsj_status']=='unique_candidate'][:500]:
    print('LSJ_REVIEW '+json.dumps(dict(strong=r['strong'],index=r['index'],lemma=r['lemma'],source_gloss=r['source_gloss'],french_gloss=r['french_gloss'],evidence=r['lsj_candidates']),ensure_ascii=False))
