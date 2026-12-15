// Run from the repository root: node scripts/build-study-index.cjs
// Optional test: node scripts/build-study-index.cjs <data-dir> <output-dir>
const fs=require('node:fs'),path=require('node:path');
const data=path.resolve(process.argv[2]||'docs/data');
const output=path.resolve(process.argv[3]||data);
const read=name=>JSON.parse(fs.readFileSync(path.join(data,name+'.json'),'utf8'));
const con=read('concordance'), texts=new Map(read('search')), renderings=read('renderings-fr');
const buckets=new Map();
for(const name of fs.readdirSync(data)){
  const m=name.match(/^lex-([GH]\d+)\.json$/);
  if(m)buckets.set(m[1],{});
}
for(const bucket of buckets.keys()){
  const lex=read('lex-'+bucket), result=buckets.get(bucket);
  for(const id of Object.keys(lex)){
    const refs=con[id]||[];
    result[id]={refs,renderings:renderings[id]||[0,[]],preview:refs.slice(0,8).map(ref=>[ref,texts.get(ref)||''])};
  }
}
fs.mkdirSync(output,{recursive:true});
for(const [bucket,entries] of buckets)fs.writeFileSync(path.join(output,'study-'+bucket+'.json'),JSON.stringify(entries));
if(!process.argv[3]){
  const manifest=path.join(data,'..','offline-assets.json');
  const assets=JSON.parse(fs.readFileSync(manifest,'utf8')).filter(x=>!/^\.\/data\/study-[GH]\d+\.json$/.test(x));
  assets.push(...[...buckets.keys()].map(b=>'./data/study-'+b+'.json'));
  fs.writeFileSync(manifest,JSON.stringify([...new Set(assets)]));
}
console.log('Index generated:',buckets.size,'files');

