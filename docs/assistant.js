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
  const drafts=new WeakMap(), aside=document.querySelector('#lexicon');
  try{history=JSON.parse(localStorage.getItem(store)||'{}')||{}}catch{}
  for(const s of Object.values(history))if(s&&typeof s==='object')delete s.busy;
  const persist=()=>{try{localStorage.setItem(store,JSON.stringify(history))}catch{}};
  const show=ai=>{document.querySelector('#lexPanelTitle').textContent=ai?'Assistant IA':'Strong';if(!ai)aside.classList.remove('ai-expanded');aside.classList.toggle('ai-open',ai);lex.hidden=ai;panel.hidden=!ai;lt.setAttribute('aria-pressed',String(!ai));at.setAttribute('aria-pressed',String(ai));if(ai)render()};
  lt.onclick=()=>show(false);at.onclick=()=>show(true);
  function config(){
    const d=el('dialog',null,'ai-config');const label=el('label','Adresse HTTPS du serveur IA');
    const input=el('input');input.type='url';input.placeholder='https://…workers.dev';input.value=endpoint();label.append(input);
    d.append(el('h3','Connexion à l’assistant'),el('p','Le serveur doit être déployé avant utilisation. Aucune clé API ne doit être saisie ici.'),label,btn('Enregistrer',()=>{try{const u=new URL(input.value);if(u.protocol!=='https:'||u.username||u.password)throw Error();localStorage.setItem(endpointKey,u.href);d.close();if(session&&!panel.hidden)render()}catch{input.setCustomValidity('Adresse HTTPS valide requise');input.reportValidity()}}),btn('Connexion par défaut',()=>{localStorage.removeItem(endpointKey);d.close();if(session&&!panel.hidden)render()}),btn('Fermer',()=>d.close()));input.oninput=()=>input.setCustomValidity('');d.onclose=()=>d.remove();document.body.append(d);d.showModal();
  }
  document.querySelector('#aiConnection').onclick=()=>{document.querySelector('#navSettings').close();config()};
  async function contextFor(sel,question){
    const ids=[...new Set([...sel.ids,...(question.match(/\b[GH]\d{1,5}\b/gi)||[]).map(x=>x.toUpperCase())])].slice(0,6);
    const entries=await Promise.all(ids.map(async id=>{
      const bucket=id[0]+Math.floor(parseInt(id.slice(1),10)/100);
      const [en,fr,study]=await Promise.all([data('lex-'+bucket).catch(()=>({})),data('lex-fr-'+bucket).catch(()=>({})),data('study-'+bucket).catch(()=>({}))]);
      const item=study[id]||{};
      return {id,variants:(en[id]||[]).map((e,i)=>({lemma:e.lemma,trans:e.trans,variant:e.variant,english:e.definition,french:fr[id]?.[i]?.variant===e.variant?fr[id][i].definition_fr:null})),totalOccurrences:(item.refs||[]).length,occurrences:(item.preview||[]).map(([ref,text])=>({ref,text}))};
    }));
    let passage=[];
    if(sel.ref){const [b,c,v]=sel.ref.split('.');const rows=await data(b).catch(()=>[]);passage=rows.filter(x=>x.chapter===+c&&x.verse>=Math.max(1,+v-3)&&x.verse<=+v+3).map(x=>({ref:b+'.'+c+'.'+x.verse,text:x.tokens.map(t=>t.text||'').join('')}))}
    return {selected:sel,passage,entries};
  }

  // Render only DOM nodes; never interpret model output as HTML.
  const aliases={'Gn':'Gen','Ge':'Gen','Ex':'Exod','Lv':'Lev','Nb':'Num','Dt':'Deut','Jos':'Josh','Jg':'Judg','Rt':'Ruth','1 S':'1Sam','2 S':'2Sam','1 R':'1Kgs','2 R':'2Kgs','1 Ch':'1Chr','2 Ch':'2Chr','Ps':'Ps','Pr':'Prov','Ec':'Eccl','Ct':'Song','Es':'Isa','Is':'Isa','Jr':'Jer','Ez':'Ezek','Dn':'Dan','Mt':'Matt','Mc':'Mark','Lc':'Luke','Jn':'John','Ac':'Acts','Rm':'Rom','Ro':'Rom','1 Co':'1Cor','2 Co':'2Cor','Ga':'Gal','Ep':'Eph','Ph':'Phil','Col':'Col','He':'Heb','Hb':'Heb','Jc':'Jas','1 P':'1Pet','2 P':'2Pet','1 Jn':'1John','2 Jn':'2John','3 Jn':'3John','Ap':'Rev'};
  const rxEscape=s=>Array.from(s,c=>'\\^$.*+?()[]{}|'.includes(c)?'\\'+c:c).join('');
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
      link.onclick=async e=>{e.preventDefault();try{const verses=await data(id);if(!verses.some(v=>v.chapter===+p[2]&&v.verse===+p[3]))throw Error('Référence biblique introuvable.');aside.classList.remove('open','ai-expanded');await navigateRef(ref)}catch(err){notify(err.message)}};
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


  async function askAgent(url,ctx,messages,progress,webSearch=false){
    const history=messages.slice(-8).map(({role,text})=>({role,text}));
    const research=[];let calls=0;
    const question=history.at(-1)?.text||'';
    const useTools=!ctx.entries.length||/occurrence|concordance|cherche|recherche|tous les|comparer|compare|lsj|bdb|bibliograph|références|versets|exhaustiv/i.test(question);
    for(let round=0;round<3;round++){
      const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({context:ctx,messages:history,agent:useTools,webSearch,research}),signal:AbortSignal.timeout(60000)});
      const result=await response.json();
      if(webSearch&&response.ok&&result.webSearchPerformed!==true)throw Error('Recherche Internet indisponible sur ce serveur.');
      if(!response.ok)throw Error(result.error||'Assistant indisponible.');
      if(typeof result.answer==='string')return {text:result.answer,sources:[...research.flatMap(r=>r.sources||[]),...(result.sources||[])]};
      if((!Array.isArray(result.tools)||!result.tools.length)&&(!Array.isArray(result.serverResults)||!result.serverResults.length)||round===2)throw Error('Recherche incomplète. Réessayez avec une question plus précise.');
      for(const item of (result.serverResults||[]).slice(0,4)){if(++calls>8)break;research.push(item);progress('Consultation : '+item.name)}
      const localCalls=(result.tools||[]).slice(0,Math.max(0,Math.min(4,8-calls)));calls+=localCalls.length;if(localCalls.length){progress('Consultation des sources bibliques…');research.push(...await Promise.all(localCalls.map(researchTool)))}
    }
    throw Error('Limite de recherche atteinte.');
  }
  async function researchTool(call){
    const args=call.args||{}, sources=[], result={name:call.name,args,result:null,sources};
    const [con,index]=await Promise.all([call.name==='occurrences'?data('concordance'):Promise.resolve({}),['occurrences','passage','search'].includes(call.name)?data('search'):Promise.resolve([])]);const texts=new Map(index);
    const bookId=String(args.book||'');const book=books.find(b=>b.id===bookId||norm(b.name)===norm(bookId));
    const page=(rows)=>rows.slice(Math.min(10000,Math.max(0,Number(args.offset)||0)),Math.min(10000,Math.max(0,Number(args.offset)||0))+30);
    const verseRows=refs=>refs.map(ref=>({ref,label:refName(ref),text:texts.get(ref)||''}));
    try{
      if(call.name==='strong'){
        const ids=[...new Set((Array.isArray(args.ids)?args.ids:[]).map(x=>String(x).toUpperCase().replace(/^([GH])0+/,'$1')).filter(x=>/^[GH]\d{1,5}$/.test(x)))].slice(0,4);
        result.result=await Promise.all(ids.map(async id=>{const b=id[0]+Math.floor(Number(id.slice(1))/100);const [en,fr]=await Promise.all([data('lex-'+b).catch(()=>({})),data('lex-fr-'+b).catch(()=>({}))]);const variants=(en[id]||[]).map((e,i)=>({lemma:e.lemma,trans:e.trans,variant:e.variant,english:e.definition,french:fr[id]?.[i]?.variant===e.variant?fr[id][i].definition_fr:null}));if(variants.length)sources.push({label:'Lexique '+id,kind:'strong',id});return {id,variants,totalOccurrences:((await data('study-'+b).catch(()=>({})))[id]?.refs||[]).length}}));
      }else if(call.name==='occurrences'){
        const id=String(args.id||'').toUpperCase().replace(/^([GH])0+/,'$1');if(!/^[GH]\d{1,5}$/.test(id))throw Error('Identifiant invalide.');
        if(bookId&&!book)throw Error('Livre inconnu.');
        let refs=(con[id]||[]).filter(r=>!book||r.startsWith(book.id+'.'));const q=norm(String(args.query||'').trim());if(q)refs=refs.filter(r=>norm(texts.get(r)||'').includes(q));
        const rows=verseRows(page(refs));result.result={total:refs.length,rows};sources.push(...rows.map(r=>({label:r.label,kind:'verse',ref:r.ref})));
      }else if(call.name==='passage'){
        if(!book)throw Error('Livre inconnu.');const c=Number(args.chapter),start=Math.max(1,Number(args.start)||1),end=Math.min(start+29,Number(args.end)||start);if(!Number.isInteger(c)||c<1||c>book.chapters)throw Error('Chapitre invalide.');
        const rows=verseRows(index.filter(([ref])=>{const [b,ch,v]=ref.split('.');return b===book.id&&+ch===c&&+v>=start&&+v<=end}).map(([r])=>r));result.result=rows;sources.push(...rows.map(r=>({label:r.label,kind:'verse',ref:r.ref})));
      }else if(call.name==='search'){
        const q=norm(String(args.query||'').trim());if(q.length<2||q.length>120)throw Error('Recherche trop courte ou longue.');if(bookId&&!book)throw Error('Livre inconnu.');
        const refs=index.filter(([r,t])=>(!book||r.startsWith(book.id+'.'))&&norm(t).includes(q)).map(([r])=>r);const rows=verseRows(page(refs));result.result={total:refs.length,rows};sources.push(...rows.map(r=>({label:r.label,kind:'verse',ref:r.ref})));
      }else if(call.name==='lexical_search'){
        const q=norm(String(args.query||'').trim());if(q.length<2||q.length>80)throw Error('Terme invalide.');
        const entries=await data('renderings-fr');const matches=Object.entries(entries).filter(([id,value])=>(!['G','H'].includes(args.language)||id.startsWith(args.language))&&(value[1]||[]).some(([word])=>norm(word).includes(q))).map(([id,value])=>({id,total:value[0],renderings:value[1].slice(0,8)}));result.result={total:matches.length,rows:page(matches)};
        sources.push({label:'Rendus français Strong (index local)',kind:'index'});
      }else throw Error('Outil inconnu.');
    }catch(e){result.result={error:e.message}}
    // Limit document payloads and explicitly flag truncation.
    if(JSON.stringify(result.result).length>26000){result.result={error:'Résultat trop volumineux : réduire les identifiants ou la plage.'};result.sources=[]}
    return result;
  }
  function openSession(key,sel){selection=sel;session=history[key]||{messages:[]};history[key]=session;session.selection=sel;tabs.hidden=!sel.ids.length;aside.classList.add('open');show(true);}
  function fresh(sel){openSession('chat:'+Date.now()+':'+Math.random().toString(36).slice(2,8),{...sel,ids:[...sel.ids]});persist();}
  document.querySelector('#openAssistant').onclick=()=>{const saved=Object.entries(history).filter(([k,s])=>k.startsWith('chat:')&&s.messages?.length&&!s.selection?.ids?.length).sort((a,b)=>(b[1].updated||0)-(a[1].updated||0))[0];if(saved)openSession(saved[0],saved[1].selection||{ids:[],word:null,ref:null});else fresh({ids:[],word:null,ref:null});};
  function showHistory(){
    const d=el('dialog',null,'ai-config ai-history');d.append(el('h3','Mes recherches IA'),btn('Fermer',()=>d.close()));
    const items=Object.entries(history).filter(([k,s])=>Array.isArray(s?.messages)&&s.messages.length).sort((a,b)=>(b[1].updated||0)-(a[1].updated||0));
    if(!items.length)d.append(el('p','Aucune conversation enregistrée.'));
    for(const [key,s] of items){const [ids,ref]=key.split('|');const sel=s.selection||{ids:ids.split(',').filter(Boolean),ref:ref||null,word:null};const row=el('div',null,'ai-history-row');row.append(btn(sel.ids.length?sel.ids.join(', ')+(sel.ref?' · '+refName(sel.ref):''):'Étude libre',async()=>{d.close();if(sel.ids.length)await entry(sel.ids,sel);openSession(key,sel)}),el('p',s.messages.find(m=>m.role==='user')?.text?.slice(0,140)||''));d.append(row)}
    d.onclose=()=>d.remove();document.body.append(d);d.showModal();
  }
  const iconPaths={
    spark:'M12 2.5 14.5 9.5 21.5 12 14.5 14.5 12 21.5 9.5 14.5 2.5 12 9.5 9.5Z',
    plus:'M12 5v14M5 12h14', history:'M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5m4-1v5l3 2',
    expand:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
    shrink:'M4 9h5V4m6 0v5h5M9 20v-5H4m11 5v-5h5',
    globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 0c-5 5-5 13 0 18m0-18c5 5 5 13 0 18M3 12h18',
    send:'m4 12 16-8-6 16-3-7-7-1Zm7 1 9-9',
    book:'M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1m0-13c3-2 6-2 9-1v13c-3-1-6-1-9 1m0-13v13',
    copy:'M8 8h12v12H8zM4 16V4h12', note:'M5 3h12l3 3v15H5zM8 10h9m-9 4h9m-9 4h5',
    link:'M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2m3 5a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2'
  };
  function icon(name){
    const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
    for(const [k,v] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.7','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))svg.setAttribute(k,v);
    p.setAttribute('d',iconPaths[name]||iconPaths.spark);svg.append(p);return svg;
  }
  function iconButton(label,name,fn,cls=''){
    const b=btn('',fn);b.className='ai-icon-button '+cls;b.title=label;b.append(icon(name),el('span',label));return b;
  }
  function sourceList(sources){
    const unique=[...new Map(sources.map(s=>[s.kind+'|'+(s.ref||s.id||s.label),s])).values()];
    const box=el('details',null,'ai-sources'),summary=el('summary');summary.append(icon('link'),el('span','Sources et références · '+unique.length));box.append(summary);
    const list=el('div',null,'ai-source-list');
    for(const s of unique){
      if(s.kind==='verse'){const a=el('a',s.label);a.href='#'+s.ref;a.onclick=e=>{e.preventDefault();aside.classList.remove('open','ai-expanded');navigateRef(s.ref)};list.append(a)}
      else if(s.kind==='strong')list.append(btn(s.label,()=>entry([s.id])));
      else if((s.kind==='scientific'||s.kind==='web')&&/^https:\/\//i.test(s.link||'')){
        const a=el('a',s.label+(s.license?' · '+s.license:''));a.href=s.link;a.target='_blank';a.rel='noopener noreferrer';list.append(a)
      }else list.append(el('p',s.label));
    }
    box.append(list);return box;
  }
  const scrollPositions=new WeakMap();let renderedSession=null;
  function render(){
    if(!session)return;
    const s=session,sel=selection,old=panel.querySelector('.ai-messages');
    if(old&&renderedSession)scrollPositions.set(renderedSession,{top:old.scrollTop,atEnd:old.scrollHeight-old.scrollTop-old.clientHeight<48});
    renderedSession=s;
    panel.replaceChildren();
    const header=el('div',null,'ai-head'), identity=el('div',null,'ai-identity'), mark=el('span',null,'ai-mark');
    mark.append(icon('spark'));const titles=el('div');titles.append(el('h3','Assistant d’étude'),el('p','Logos · Bible Strong'));identity.append(mark,titles);
    const actions=el('div',null,'ai-toolbar');
    actions.append(iconButton('Nouvelle étude','plus',()=>fresh(sel)),iconButton('Historique','history',showHistory));
    if(sel.ids.length)actions.append(iconButton(aside.classList.contains('ai-expanded')?'Réduire':'Plein écran',aside.classList.contains('ai-expanded')?'shrink':'expand',()=>{aside.classList.toggle('ai-expanded');render()}));
    header.append(identity,actions);panel.append(header);
    if(sel.ids.length){
      const ctx=el('div',null,'ai-context');ctx.append(icon('book'),el('span',sel.ids.join(' · ')+(sel.word?' — '+sel.word:'')+(sel.ref?' · '+refName(sel.ref):'')));panel.append(ctx);
    }
    const messages=el('div',null,'ai-messages');messages.setAttribute('role','log');messages.setAttribute('aria-label','Conversation avec l’assistant');
    if(!s.messages.length){
      const welcome=el('section',null,'ai-welcome'), badge=el('span',null,'ai-welcome-mark');badge.append(icon('spark'));
      welcome.append(badge,el('h4',sel.ids.length?'Explorer ce passage':'Que souhaitez-vous étudier ?'),el('p','Posez une question biblique, comparez des mots ou approfondissez un passage.'));
      const shortcuts=el('div',null,'ai-shortcuts');
      const prompts=sel.ids.length?['Quel est le sens dans ce passage ?','Analyse linguistique et grammaticale','Approfondir le sens théologique','Comparer les occurrences bibliques']:['Étudie Jean 1:1','Compare les mots grecs pour amour','Recherche les passages sur la foi'];
      for(const q of prompts)shortcuts.append(btn(q,()=>{input.value=q;drafts.set(s,q);syncInput();input.focus()}));
      welcome.append(shortcuts);messages.append(welcome);
    }
    for(const m of s.messages){
      const bubble=el('article',null,'ai-bubble '+m.role), by=el('div',null,'ai-byline');
      if(m.role==='assistant'){const dot=el('span',null,'ai-avatar');dot.append(icon('spark'));by.append(dot,el('strong','Assistant'))}
      else by.append(el('strong','Vous'));
      bubble.append(by,m.role==='assistant'?formatted(m.text):el('p',m.text));
      if(m.role==='assistant'){
        const tools=el('div',null,'ai-actions');
        tools.append(iconButton('Copier','copy',async()=>{try{await navigator.clipboard.writeText(m.text);notify('Réponse copiée.')}catch{notify('Copie indisponible.')}}));
        if(sel.ref)tools.append(iconButton('Enregistrer dans mes notes','note',async()=>{try{await window.bibleCarnet.appendAI(sel.ref,sel.ids,m.text);notify('Réponse ajoutée au carnet.')}catch(err){notify(err.message||'Enregistrement impossible.')}}));
        bubble.append(tools);if(Array.isArray(m.sources)&&m.sources.length)bubble.append(sourceList(m.sources));
      }
      messages.append(bubble);
    }
    if(pending.has(s)){const progress=el('div',s.progress||'Recherche en cours…','ai-progress');progress.dataset.aiProgress='true';progress.setAttribute('role','status');messages.append(progress)}
    panel.append(messages);
    const composer=el('div',null,'ai-composer'),form=el('form',null,'ai-form'),input=el('textarea');
    input.placeholder='Posez votre question biblique…';input.maxLength=2000;input.rows=2;input.value=drafts.get(s)||'';input.setAttribute('aria-label','Question biblique');
    const send=el('button',null,'ai-send');send.type='submit';send.append(icon('send'),el('span','Envoyer'));
    function syncInput(){send.disabled=pending.has(s)||!input.value.trim();input.style.height='auto';input.style.height=Math.min(160,Math.max(58,input.scrollHeight))+'px'}
    input.oninput=()=>{drafts.set(s,input.value);syncInput()};
    input.onkeydown=e=>{if(e.key==='Enter'&&matchMedia('(pointer:fine)').matches&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();if(!send.disabled)form.requestSubmit()}};
    form.append(input,send);
    const options=el('div',null,'ai-composer-options'),webLabel=el('label',null,'ai-web-option'),webInput=el('input');
    webInput.type='checkbox';webInput.checked=s.webSearch===true;webInput.onchange=()=>{s.webSearch=webInput.checked;persist()};
    webLabel.append(webInput,icon('globe'),el('span','Recherche Internet'));webLabel.title='Envoie la question à Wikipédia et Crossref';
    options.append(webLabel,el('small','Wikipédia et Crossref · facultatif'));
    composer.append(form,options,el('small','Les questions et le contexte sont transmis au fournisseur IA. Vérifiez les références des réponses.'));
    panel.append(composer);syncInput();
    const pos=scrollPositions.get(s);requestAnimationFrame(()=>{messages.scrollTop=!pos||pos.atEnd||pending.has(s)?messages.scrollHeight:pos.top});
    form.onsubmit=async e=>{
      e.preventDefault();const q=input.value.trim(),url=endpoint();if(!q||pending.has(s))return;
      if(!navigator.onLine){notify('Connexion Internet nécessaire.');return}
      if(s.messages.length>=40){notify('Commencez une nouvelle conversation.');return}
      drafts.delete(s);s.messages.push({role:'user',text:q});pending.add(s);render();
      try{
        const ctx=await contextFor(sel,q);
        const result=await askAgent(url,ctx,s.messages,p=>{s.progress=p;if(session===s){const n=panel.querySelector('[data-ai-progress]');if(n)n.textContent=p}},s.webSearch===true);
        s.messages.push({role:'assistant',text:result.text,sources:result.sources});s.updated=Date.now();
      }catch(err){s.messages.pop();drafts.set(s,q);notify(err.message||'La connexion a échoué.')}
      finally{pending.delete(s);delete s.progress;persist();if(session===s&&!panel.hidden)render()}
    };
  }
  window.strongAssistant={select(ids,context){selection={ids:[...ids],word:context?.word||null,ref:context?.ref||null};aside.classList.remove('ai-expanded');const key=ids.join(',')+'|'+(selection.ref||'');session=history[key]||{messages:[]};history[key]=session;session.selection=selection;tabs.hidden=false;show(false)}};
})();


