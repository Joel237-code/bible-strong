const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const data=path.resolve(process.argv[2]||'docs/data'),out=path.resolve(process.argv[3]||data);
const read=(dir,name)=>JSON.parse(fs.readFileSync(path.join(dir,name+'.json'),'utf8'));
const con=read(data,'concordance'),texts=new Map(read(data,'search')),renderings=read(data,'renderings-fr');
let count=0;
for(const name of fs.readdirSync(data)){
  const match=name.match(/^lex-([GH]\d+)\.json$/);if(!match)continue;
  const bucket=match[1],lex=read(data,'lex-'+bucket),study=read(out,'study-'+bucket);
  for(const id of Object.keys(lex)){
    assert.deepEqual(study[id].refs,con[id]||[],id+' références');
    assert.deepEqual(study[id].renderings,renderings[id]||[0,[]],id+' rendus');
    assert.deepEqual(study[id].preview,(con[id]||[]).slice(0,8).map(r=>[r,texts.get(r)||'']),id+' aperçus');
    count++;
  }
}
console.log('Index vérifié :',count,'identifiants');

