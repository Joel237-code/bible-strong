(() => {
  const panel=document.querySelector('#strongAssistant'), tabs=document.querySelector('#strongTabs'), lex=document.querySelector('#lexContent');
  const lt=document.querySelector('#strongLexTab'), at=document.querySelector('#strongAiTab');
  const store='logos-ai-history-v1', endpointKey='logos-ai-endpoint-v1';
  const defaultEndpoint='https://logos-bible-ai.joeltchokongoe.workers.dev';
  const endpoint=()=>{try{return localStorage.getItem(endpointKey)||defaultEndpoint}catch{return defaultEndpoint}};
  const pending=new WeakSet();
  const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n};
  const btn=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b};
  let selection=null, session=null, history={};
  try{history=JSON.parse(localStorage.getItem(store)||'{}')||{}}catch{}
  for(const s of Object.values(history))if(s&&typeof s==='object')delete s.busy;
  const persist=()=>{try{localStorage.setItem(store,JSON.stringify(history))}catch{}};
  const show=ai=>{lex.hidden=ai;panel.hidden=!ai;lt.setAttribute('aria-pressed',String(!ai));at.setAttribute('aria-pressed',String(ai));if(ai)render()};
  lt.onclick=()=>show(false);at.onclick=()=>show(true);
  function config(){
    const d=el('dialog',null,'ai-config');const label=el('label','Adresse HTTPS du serveur IA');
    const input=el('input');input.type='url';input.placeholder='https://…workers.dev';input.value=endpoint();label.append(input);
    d.append(el('h3','Connexion à l’assistant'),el('p','Le serveur doit être déployé avant utilisation. Aucune clé API ne doit être saisie ici.'),label,btn('Enregistrer',()=>{try{const u=new URL(input.value);if(u.protocol!=='https:'||u.username||u.password)throw Error();localStorage.setItem(endpointKey,u.href);d.close();render()}catch{input.setCustomValidity('Adresse HTTPS valide requise');input.reportValidity()}}),btn('Connexion par défaut',()=>{localStorage.removeItem(endpointKey);d.close();render()}),btn('Fermer',()=>d.close()));input.oninput=()=>input.setCustomValidity('');d.onclose=()=>d.remove();document.body.append(d);d.showModal();
  }
  async function contextFor(sel,question){
    const ids=[...new Set([...sel.ids,...(question.match(/\b[GH]\d{1,5}\b/gi)||[]).map(x=>x.toUpperCase())])].slice(0,6);
    const [con,index]=await Promise.all([data('concordance'),data('search')]);const texts=new Map(index);
    const entries=await Promise.all(ids.map(async id=>{const bucket=id[0]+Math.floor(Number(id.slice(1))/100);const [en,fr]=await Promise.all([data('lex-'+bucket).catch(()=>({})),data('lex-fr-'+bucket).catch(()=>({}))]);const refs=con[id]||[];return {id,variants:(en[id]||[]).map((e,i)=>({lemma:e.lemma,trans:e.trans,variant:e.variant,english:e.definition,french:fr[id]?.[i]?.variant===e.variant?fr[id][i].definition_fr:null})),totalOccurrences:refs.length,occurrences:refs.slice(0,24).map(ref=>({ref,text:texts.get(ref)||''}))}}));
    let passage=[];if(sel.ref){const [b,c,v]=sel.ref.split('.');for(let i=Math.max(1,+v-3);i<=+v+3;i++){const ref=b+'.'+c+'.'+i;if(texts.has(ref))passage.push({ref,text:texts.get(ref)})}}
    return {selected:sel,passage,entries};
  }

  // Render only DOM nodes; never interpret model output as HTML.
  const aliases={'Gn':'Gen','Ge':'Gen','Ex':'Exod','Lv':'Lev','Nb':'Num','Dt':'Deut','Jos':'Josh','Jg':'Judg','Rt':'Ruth','1 S':'1Sam','2 S':'2Sam','1 R':'1Kgs','2 R':'2Kgs','1 Ch':'1Chr','2 Ch':'2Chr','Ps':'Ps','Pr':'Prov','Ec':'Eccl','Ct':'Song','Es':'Isa','Is':'Isa','Jr':'Jer','Ez':'Ezek','Dn':'Dan','Mt':'Matt','Mc':'Mark','Lc':'Luke','Jn':'John','Ac':'Acts','Rm':'Rom','Ro':'Rom','1 Co':'1Cor','2 Co':'2Cor','Ga':'Gal','Ep':'Eph','Ph':'Phil','Col':'Col','He':'Heb','Hb':'Heb','Jc':'Jas','1 P':'1Pet','2 P':'2Pet','1 Jn':'1John','2 Jn':'2John','3 Jn':'3John','Ap':'Rev'};
  const rxEscape=s=>s.replace(/[.*+?^\${}()|[\]\\]/g,'\\  function render(){');
  function inline(parent, value){
    const map=new Map(Object.entries(aliases).map(([k,v])=>[norm(k),v]));
    for(const b of books){map.set(norm(b.id),b.id);map.set(norm(b.name),b.id)}
    const names=[...new Set([...Object.keys(aliases),...books.flatMap(b=>[b.name,b.id])])].sort((a,b)=>b.length-a.length).map(rxEscape).join('|');
    const pattern=new RegExp('(\\*\\*[^*\\n]+\\*\\*|\\x60[^\\x60\\n]+\\x60|(?<![\\p{L}\\p{N}])(?:'+names+')[ .]+\\d{1,3}[:.]\\d{1,3}(?:[-–]\\d{1,3})?(?!\\d))','giu');
    let pos=0;for(const m of value.matchAll(pattern)){parent.append(document.createTextNode(value.slice(pos,m.index)));const token=m[0];pos=m.index+token.length;
      if(token.startsWith('**')){const strong=el('strong');inline(strong,token.slice(2,-2));parent.append(strong);continue}
      if(token.startsWith('\x60')){parent.append(el('code',token.slice(1,-1)));continue}
      const p=token.match(/^(.*?)[ .]+(\d{1,3})[:.](\d{1,3})(?:[-–](\d{1,3}))?$/u);
      const id=p&&map.get(norm(p[1]));const b=books.find(b=>b.id===id);
      if(!b||+p[2]<1||+p[2]>b.chapters||+p[3]<1||+p[3]>176){parent.append(document.createTextNode(token));continue}
      const ref=id+'.'+Number(p[2])+'.'+Number(p[3]);const link=el('a',token,'ai-ref');link.href='#'+ref;
      link.onclick=async e=>{e.preventDefault();try{const verses=await data(id);if(!verses.some(v=>v.chapter===+p[2]&&v.verse===+p[3]))throw Error('Référence biblique introuvable.');await navigateRef(ref)}catch(err){notify(err.message)}};
      parent.append(link);
    }parent.append(document.createTextNode(value.slice(pos)));
  }
  function formatted(value){
    const root=el('div',null,'ai-formatted'), lines=value.replace(/\r\n/g,'\n').split('\n');let i=0;
    const add=(tag,text,target=root)=>{const n=el(tag);inline(n,text);target.append(n);return n};
    const cells=line=>line.trim().replace(/^\||\|$/g,'').split('|').map(x=>x.trim());
    const separator=line=>/^\s*\|?[\s:|-]+\|?\s*$/.test(line)&&line.includes('-')&&line.includes('|');
    while(i<lines.length){const line=lines[i].trim();if(!line){i++;continue}
      if(line.includes('|')&&i+1<lines.length&&separator(lines[i+1])){const wrap=el('div',null,'ai-table-wrap'),table=el('table'),thead=el('thead'),tr=el('tr');for(const c of cells(line))add('th',c,tr);thead.append(tr);table.append(thead);i+=2;const body=el('tbody');while(i<lines.length&&lines[i].includes('|')&&lines[i].trim()){const row=el('tr');for(const c of cells(lines[i++]))add('td',c,row);body.append(row)}table.append(body);wrap.append(table);root.append(wrap);continue}
      const h=line.match(/^#{1,6}\s+(.+)$/);if(h){add('h4',h[1]);i++;continue}
      const list=line.match(/^([-*+]|\d+[.)])\s+(.+)$/);if(list){const ordered=/^\d/.test(list[1]), ul=el(ordered?'ol':'ul');if(ordered)ul.start=parseInt(list[1],10);while(i<lines.length){const m=lines[i].trim().match(/^([-*+]|\d+[.)])\s+(.+)$/);if(!m||/^\d/.test(m[1])!==ordered)break;add('li',m[2],ul);i++}root.append(ul);continue}
      if(line.startsWith('> '))add('blockquote',line.slice(2));else add('p',line);i++;
    }return root;
  }

  function render(){
    if(!session)return;const s=session, sel=selection;panel.replaceChildren();
    const header=el('div',null,'ai-head');header.append(el('h3','✦ Assistant d’étude biblique'),btn('⚙ Connexion',config));panel.append(header);
    panel.append(el('p',sel.ids.join(' · ')+(sel.word?' — '+sel.word:'')+(sel.ref?' · '+refName(sel.ref):''),'ai-context'));
    const status=el('p',navigator.onLine?'Les questions et le contexte biblique sont transmis au fournisseur IA.':'Hors connexion — historique consultable.','ai-status');panel.append(status);
    const messages=el('div',null,'ai-messages');messages.setAttribute('aria-live','polite');
    for(const m of s.messages){const bubble=el('div',null,'ai-bubble '+m.role);bubble.append(el('strong',m.role==='user'?'Vous':'Assistant'),m.role==='assistant'?formatted(m.text):el('p',m.text));if(m.role==='assistant'){const actions=el('div',null,'ai-actions');actions.append(btn('Copier',async()=>{try{await navigator.clipboard.writeText(m.text);notify('Réponse copiée.')}catch{notify('Copie indisponible.')}}));if(sel.ref)actions.append(btn('Enregistrer dans mes notes',async()=>{try{await window.bibleCarnet.appendAI(sel.ref,sel.ids,m.text);notify('Réponse ajoutée au carnet.')}catch(err){notify(err.message||'Enregistrement impossible.')}}));bubble.append(actions)}messages.append(bubble)}if(pending.has(s))messages.append(el('p','Recherche en cours…','ai-status'));panel.append(messages);
    const form=el('form',null,'ai-form'), input=el('textarea');input.placeholder='Posez votre question…';input.maxLength=2000;input.rows=3;input.setAttribute('aria-label','Question biblique');const send=el('button','Envoyer');send.type='submit';send.disabled=pending.has(s);form.append(input,send);
    const shortcuts=el('div',null,'ai-shortcuts');for(const q of ['Quel est le sens dans ce passage ?','Analyse linguistique et grammaticale','Approfondir le sens théologique','Comparer les occurrences bibliques'])shortcuts.append(btn(q,()=>{input.value=q;input.focus()}));if(!s.messages.length)panel.append(shortcuts);
    panel.append(form,btn('Nouvelle conversation',()=>{if(pending.has(s)||!confirm('Effacer cette conversation locale ?'))return;s.messages=[];persist();render()}),el('small','Les réponses IA peuvent contenir des erreurs. Vérifiez les références et les sources.'));
    form.onsubmit=async e=>{e.preventDefault();const q=input.value.trim(),url=endpoint();if(!q||pending.has(s))return;if(!navigator.onLine){notify('Connexion Internet nécessaire.');return}if(s.messages.length>=40){notify('Commencez une nouvelle conversation.');return}
      s.messages.push({role:'user',text:q});pending.add(s);render();
      try{const ctx=await contextFor(sel,q);const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({context:ctx,messages:s.messages.slice(-12).map(({role,text})=>({role,text}))}),signal:AbortSignal.timeout(60000)});const result=await response.json();if(!response.ok||typeof result.answer!=='string')throw Error(result.error||'Assistant indisponible.');s.messages.push({role:'assistant',text:result.answer});}
      catch(err){s.messages.pop();notify(err.message||'La connexion a échoué.');}finally{pending.delete(s);persist();if(session===s&&!panel.hidden)render()}
    };
  }
  window.strongAssistant={select(ids,context){selection={ids:[...ids],word:context?.word||null,ref:context?.ref||null};const key=ids.join(',')+'|'+(selection.ref||'');session=history[key]||{messages:[]};history[key]=session;tabs.hidden=false;show(false)}};
})();