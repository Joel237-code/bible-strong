(() => {
  const panel=document.querySelector('#strongAssistant'), tabs=document.querySelector('#strongTabs'), lex=document.querySelector('#lexContent');
  const lt=document.querySelector('#strongLexTab'), at=document.querySelector('#strongAiTab');
  const store='logos-ai-history-v1', endpointKey='logos-ai-endpoint-v1';
  const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
  const btn=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b};
  let selection=null, session=null, history={};
  try{history=JSON.parse(localStorage.getItem(store)||'{}')||{}}catch{}
  const persist=()=>{try{localStorage.setItem(store,JSON.stringify(history))}catch{}};
  const show=ai=>{lex.hidden=ai;panel.hidden=!ai;lt.setAttribute('aria-pressed',String(!ai));at.setAttribute('aria-pressed',String(ai));if(ai)render()};
  lt.onclick=()=>show(false);at.onclick=()=>show(true);
  function config(){
    const d=el('dialog',null,'ai-config');const label=el('label','Adresse HTTPS du serveur IA');
    const input=el('input');input.type='url';input.placeholder='https://…workers.dev';input.value=localStorage.getItem(endpointKey)||'';label.append(input);
    d.append(el('h3','Connexion à l’assistant'),el('p','Le serveur doit être déployé avant utilisation. Aucune clé API ne doit être saisie ici.'),label,btn('Enregistrer',()=>{try{const u=new URL(input.value);if(u.protocol!=='https:'||u.username||u.password)throw Error();localStorage.setItem(endpointKey,u.href);d.close();render()}catch{input.setCustomValidity('Adresse HTTPS valide requise');input.reportValidity()}}),btn('Fermer',()=>d.close()));input.oninput=()=>input.setCustomValidity('');d.onclose=()=>d.remove();document.body.append(d);d.showModal();
  }
  async function contextFor(sel,question){
    const ids=[...new Set([...sel.ids,...(question.match(/\b[GH]\d{1,5}\b/gi)||[]).map(x=>x.toUpperCase())])].slice(0,6);
    const [con,index]=await Promise.all([data('concordance'),data('search')]);const texts=new Map(index);
    const entries=await Promise.all(ids.map(async id=>{const bucket=id[0]+Math.floor(Number(id.slice(1))/100);const [en,fr]=await Promise.all([data('lex-'+bucket).catch(()=>({})),data('lex-fr-'+bucket).catch(()=>({}))]);const refs=con[id]||[];return {id,variants:(en[id]||[]).map((e,i)=>({lemma:e.lemma,trans:e.trans,variant:e.variant,english:e.definition,french:fr[id]?.[i]?.variant===e.variant?fr[id][i].definition_fr:null})),totalOccurrences:refs.length,occurrences:refs.slice(0,24).map(ref=>({ref,text:texts.get(ref)||''}))}}));
    let passage=[];if(sel.ref){const [b,c,v]=sel.ref.split('.');for(let i=Math.max(1,+v-3);i<=+v+3;i++){const ref=b+'.'+c+'.'+i;if(texts.has(ref))passage.push({ref,text:texts.get(ref)})}}
    return {selected:sel,passage,entries};
  }
  function render(){
    if(!session)return;const s=session, sel=selection;panel.replaceChildren();
    const header=el('div',null,'ai-head');header.append(el('h3','✦ Assistant d’étude biblique'),btn('⚙ Connexion',config));panel.append(header);
    panel.append(el('p',sel.ids.join(' · ')+(sel.word?' — '+sel.word:'')+(sel.ref?' · '+refName(sel.ref):''),'ai-context'));
    const status=el('p',localStorage.getItem(endpointKey)?'IA en ligne : les questions et le contexte biblique sont envoyés au fournisseur.':'Assistant non connecté — configurez le serveur.','ai-status');panel.append(status);
    const messages=el('div',null,'ai-messages');messages.setAttribute('aria-live','polite');
    for(const m of s.messages){const bubble=el('div',null,'ai-bubble '+m.role);bubble.append(el('strong',m.role==='user'?'Vous':'Assistant'),el('p',m.text));if(m.role==='assistant')bubble.append(btn('Copier',async()=>{try{await navigator.clipboard.writeText(m.text);notify('Réponse copiée.')}catch{notify('Copie indisponible.')}}));messages.append(bubble)}panel.append(messages);
    const form=el('form',null,'ai-form'), input=el('textarea');input.placeholder='Posez votre question…';input.maxLength=2000;input.rows=3;input.setAttribute('aria-label','Question biblique');const send=el('button','Envoyer');send.type='submit';send.disabled=!!s.busy;form.append(input,send);
    const shortcuts=el('div',null,'ai-shortcuts');for(const q of ['Quel est le sens dans ce passage ?','Analyse linguistique et grammaticale','Approfondir le sens théologique','Comparer les occurrences bibliques'])shortcuts.append(btn(q,()=>{input.value=q;input.focus()}));if(!s.messages.length)panel.append(shortcuts);
    panel.append(form,btn('Nouvelle conversation',()=>{if(s.busy||!confirm('Effacer cette conversation locale ?'))return;s.messages=[];persist();render()}),el('small','Les réponses IA peuvent contenir des erreurs. Vérifiez les références et les sources.'));
    form.onsubmit=async e=>{e.preventDefault();const q=input.value.trim(),url=localStorage.getItem(endpointKey);if(!q||s.busy)return;if(!url){config();return}if(!navigator.onLine){notify('Connexion Internet nécessaire.');return}if(s.messages.length>=40){notify('Commencez une nouvelle conversation.');return}
      s.messages.push({role:'user',text:q});s.busy=true;persist();render();
      try{const ctx=await contextFor(sel,q);const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({context:ctx,messages:s.messages.slice(-12).map(({role,text})=>({role,text}))}),signal:AbortSignal.timeout(60000)});const result=await response.json();if(!response.ok||typeof result.answer!=='string')throw Error(result.error||'Assistant indisponible.');s.messages.push({role:'assistant',text:result.answer});}
      catch(err){s.messages.pop();notify(err.message||'La connexion a échoué.');}finally{s.busy=false;persist();if(session===s&&!panel.hidden)render()}
    };
  }
  window.strongAssistant={select(ids,context){selection={ids:[...ids],word:context?.word||null,ref:context?.ref||null};const key=ids.join(',')+'|'+(selection.ref||'');session=history[key]||{messages:[]};session.busy=false;history[key]=session;tabs.hidden=false;show(false)}};
})();