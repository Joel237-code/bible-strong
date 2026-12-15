import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const source=await readFile(new URL('../cloudflare/worker.js',import.meta.url),'utf8');
const worker=(await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'))).default;
const env={GEMINI_API_KEY:'test',GEMINI_MODEL:'test',AI_LIMITER:{limit:async()=>({success:true})}};
let calls=[],lastBody;
globalThis.fetch=async (url,options)=>{
  const u=String(url);calls.push(u);
  if(u.includes('wikipedia.org'))return Response.json({query:{search:[{pageid:123,title:'Alliance',snippet:'<span>Alliance</span> biblique'}]}});
  if(u.includes('crossref.org'))return Response.json({message:{items:[{DOI:'10.1234/example',title:['Étude biblique'],author:[{family:'Auteur'}],published:{'date-parts':[[2020]]}}]}});
  if(u.includes('generativelanguage.googleapis.com')){lastBody=JSON.parse(options.body);return Response.json({candidates:[{content:{parts:[{text:'Réponse de test'}]}}]})}
  throw Error('Unexpected URL: '+u);
};
async function ask(webSearch){
  const req=new Request('https://example.workers.dev',{method:'POST',headers:{Origin:'https://joel237-code.github.io','Content-Type':'application/json'},body:JSON.stringify({context:{entries:[]},messages:[{role:'user',text:'Alliance biblique'}],agent:true,webSearch,research:[]})});
  const response=await worker.fetch(req,env);assert.equal(response.status,200);return response.json();
}
let result=await ask(false);assert.equal(calls.length,1);assert.equal(result.webSearchPerformed,false);
calls=[];result=await ask(true);assert.equal(calls.length,3);assert.equal(result.webSearchPerformed,true);
assert.equal(result.sources.length,2);assert.equal(result.sources[0].link,'https://fr.wikipedia.org/?curid=123');
assert.ok(JSON.stringify(lastBody).includes('10.1234/example'));
console.log('Tests recherche Internet : OK');

