import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFile} from 'node:fs/promises';
class Element {
  constructor(tag){this.tagName=tag;this.children=[];this.style={};this.dataset={};this.attributes={};this.value='';this.hidden=false;this.scrollHeight=60;this.scrollTop=0;this.clientHeight=60;this.classList={add(){},remove(){},toggle(){},contains(){return false}}}
  append(...nodes){this.children.push(...nodes)}
  replaceChildren(...nodes){this.children=nodes}
  setAttribute(k,v){this.attributes[k]=v}
  querySelector(q){return find(this,n=>q==='.'+n.className||q==='[data-ai-progress]'&&n.dataset.aiProgress)}
  focus(){} requestSubmit(){return this.onsubmit?.({preventDefault(){}})}
}
function find(root,predicate){for(const c of root.children||[]){if(typeof c==='object'&&c){if(predicate(c))return c;const hit=find(c,predicate);if(hit)return hit}}return null}
const nodes=new Map(),storage=new Map(),document={
  body:new Element('body'),querySelector(q){if(!nodes.has(q))nodes.set(q,new Element(q));return nodes.get(q)},
  createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t),createTextNode:t=>({textContent:t})
};
let requests=[];
const context={document,window:{},navigator:{onLine:true},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
  requestAnimationFrame:f=>f(),matchMedia:()=>({matches:true}),AbortSignal,URL,console,
  fetch:async(_,opts)=>{requests.push(JSON.parse(opts.body));return {ok:true,json:async()=>({answer:'Réponse de test',sources:[{kind:'web',label:'Source',link:'https://fr.wikipedia.org/?curid=1'}],webSearchPerformed:true})}},
  data:async()=>({}),books:[],norm:s=>s,refName:s=>s,notify(){},entry(){},navigateRef(){}};
vm.runInNewContext(await readFile(new URL('../docs/assistant.js',import.meta.url),'utf8'),context);
document.querySelector('#openAssistant').onclick();
const panel=document.querySelector('#strongAssistant');
const form=find(panel,n=>n.tagName==='form'),input=find(form,n=>n.tagName==='textarea'),toggle=find(panel,n=>n.tagName==='input'&&n.type==='checkbox');
assert.ok(form&&input&&toggle);assert.equal(find(form,n=>n.type==='submit').disabled,true);
input.value='Étudie Jean 1:1';input.oninput();toggle.checked=true;toggle.onchange();
await form.onsubmit({preventDefault(){}});
assert.equal(requests.length,1);assert.equal(requests[0].webSearch,true);
assert.ok(find(panel,n=>n.textContent==='Réponse de test')||find(panel,n=>n.className==='ai-bubble assistant'));
console.log('Interface assistant : rendu, saisie et envoi simulés OK');

