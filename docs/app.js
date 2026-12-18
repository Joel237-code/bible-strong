const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const cache=new Map();async function data(name){if(!cache.has(name))cache.set(name,fetch('./data/'+name+'.json').then(r=>{if(!r.ok)throw Error('Données indisponibles. Vérifiez votre connexion.');return r.json()}).catch(e=>{cache.delete(name);throw e}));return cache.get(name)}
let books=[],book='John',chapter=1,selected=1,rows=[],activeStrong='',searchRows=[],resultRows=[],limit=50,lexSeq=0,readSeq=0;
const notify=t=>{$('#toast').textContent=t;$('#toast').style.display='block';setTimeout(()=>$('#toast').style.display='none',5000)};
const name=b=>books.find(x=>x.id===b)?.name||b;const refName=r=>{let [b,c,v]=r.split('.');return name(b)+' '+c+':'+v};
function chapters(){let b=books.find(x=>x.id===book);$('#book').value=book;$('#chapter').innerHTML=Array.from({length:b.chapters},(_,i)=>`<option value="${i+1}">${i+1}</option>`).join('');$('#chapter').value=chapter;}
const readingKey = 'bible-strong-reading-position-v1';
let displayedPassage = null;
let readingTimer;
function saveReadingPosition() {
  if (!displayedPassage || $('#reading').hidden || displayedPassage.sequence !== readSeq) return;
  const {ref} = displayedPassage;
  try { localStorage.setItem(readingKey, JSON.stringify({ref, y: window.scrollY})); } catch {}
}
function getReadingPosition() {
  try { return JSON.parse(localStorage.getItem(readingKey)); } catch { return null; }
}
window.addEventListener('scroll', () => {
  clearTimeout(readingTimer);
  readingTimer = setTimeout(saveReadingPosition, 150);
}, {passive:true});
window.addEventListener('pagehide', saveReadingPosition);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') saveReadingPosition();
});

function groupStrongTokens(tokens) {
    const result = [];
    const key = t => [...t.strong].sort().join(',');

    for (let i = 0; i < tokens.length; i++) {
        const t = tokens[i];
        const last = result[result.length - 1];

        if (
            last &&
            last.text.trim() &&
            last.strong.length &&
            !t.strong.length &&
            /^\s+$/.test(t.text)
        ) {
            const next = tokens[i + 1];

            if (
                next &&
                next.text.trim() &&
                next.strong.length &&
                key(last) === key(next)
            ) {
                last.text += t.text + next.text;
                i++;
                continue;
            }
        }

        result.push({
            ...t,
            strong: [...t.strong]
        });
    }

    return result;
}

async function read(b=book,c=chapter,v=0,restoreY=null){let seq=++readSeq;book=b;chapter=Number(c);selected=Number(v);try{chapters();$('#reading').hidden=false;$('#results').hidden=true;$('#title').innerHTML=esc(name(book))+' <em>'+chapter+'</em>';$('#testament').textContent=books.findIndex(x=>x.id===book)<39?'ANCIEN TESTAMENT':'NOUVEAU TESTAMENT';$('.chapterhead .eyebrow').textContent='LOUIS SEGOND 1910';$('#verses').textContent='Chargement…';rows=await data(book);if(seq!==readSeq)return;let vs=rows.filter(x=>x.chapter===chapter);$('#verses').innerHTML=vs.map(x=>`<p class="verse ${x.verse===selected?'selected':''}" id="v${x.verse}"><span class="verse-number">${x.verse}</span>${groupStrongTokens(x.tokens).map(t=>t.text?(t.strong.length?`<button class="word" data-strong="${esc(t.strong.join(','))}" title="${esc(t.strong.join(' · '))}">${esc(t.text)}</button>`:esc(t.text)):'').join('')}${x.tokens.some(t=>t.strong.length)?'':'<span class="unmapped"> — Strong non balisé dans la source</span>'}</p>`).join('');const ref=book+'.'+chapter+'.'+(selected||vs[0].verse);history.replaceState(null,'','#'+ref);$('#prev').disabled=book===books[0].id&&chapter===1;$('#next').disabled=book===books.at(-1).id&&chapter===books.at(-1).chapters;requestAnimationFrame(()=>{if(seq!==readSeq)return;if(restoreY!==null)window.scrollTo(0,restoreY);else if(selected>1)$('#v'+selected)?.scrollIntoView({block:'center',behavior:'instant'});else window.scrollTo(0,0);displayedPassage={ref,sequence:seq};saveReadingPosition()})}catch(e){$('#verses').textContent=e.message}}
async function navigateRef(ref){const [b,c,v]=ref.split('.');if(innerWidth<901)$('#lexicon').classList.remove('open');await read(b,c,v)}
function frenchDefinitionCredit(entry){
  if(entry.review_status==="bloqué")return entry.lexical_reference?"Identification provisoire. La preuve textuelle reste à confirmer.":"Traduction provisoire. La forme grecque exacte reste à confirmer dans un témoin.";
  const source=entry.lexical_reference;
  if(!source)return "Traduction automatique de l’anglais — non révisée. Des erreurs de sens sont possibles ; comparez avec la source anglaise.";
  const review=entry.review_status==="ambigu"?"Sens ou identification en contexte à confirmer.":"Alignements et revue philologique complète à confirmer.";
  return "Adaptation française d’après "+esc(source.source)+", "+esc(source.id)+(source.license?" · "+esc(source.license):"")+(entry.complement_lsj?" · LSJ "+esc(entry.complement_lsj.id):"")+". "+review;
}
function frequentRenderings(id,renderings){const [total=0,rows=[]]=renderings[id]||[];if(!rows.length)return "";return `<section class="renderings"><div class="label">RENDUS LES PLUS FRÉQUENTS DANS LA SEGOND</div><div class="rendering-list">${rows.map(([word,count],i)=>`<span class="rendering ${i===0?'primary':''}">${esc(word)} <b>${count}</b></span>`).join('')}</div><small>Comptage automatique des ${total.toLocaleString('fr-FR')} expressions balisées regroupées · formes regroupées sans tenir compte des majuscules ni des accents.</small></section>`}
function briefFrenchSense(translated){
  return [translated?.summary_fr,translated?.gloss_expanded_fr,translated?.gloss_fr]
    .find(value=>typeof value==='string'&&value.trim())?.trim()||'';
}
// G2424G–J share a definition. G2424K contains a misplaced entry for Joses.
// Keep the source records intact and restrict this view to the known set.
function displayEntries(id,rows,translations,context){
  const pairs=rows.map((e,i)=>({e,translated:translations?.[i]}));
  if(id!=='G2424'||rows.map(e=>e.variant).join('|')!=='G2424G =|G2424H = a Name of|G2424I = the Greek of|G2424J = a Name of|G2424K =')return pairs;
  const word=context?.word?.trim().toLowerCase();
  const joshua=word==='josué'||['Acts.7.45','Heb.4.8'].includes(context?.ref);
  const {e,translated}=pairs[joshua?2:0];
  const summary_fr=joshua?'Josué':word==='jésus'?'Jésus':'Jésus ou Josué, selon le passage';
  const definition_fr='Le nom grec Ἰησοῦς correspond aux formes hébraïques Yéshoua et Yéhoshoua. Il désigne notamment Jésus-Christ (Matthieu 1:21) et Josué (Actes 7:45 et Hébreux 4:8). Il est aussi porté par Jésus, surnommé Justus (Colossiens 4:11).';
  return [{e,translated:translated?.variant===e.variant?{...translated,summary_fr,definition_fr}:null,
    credit:'Synthèse des variantes de G2424 d’après la définition anglaise.'}];
}
async function entry(ids,context=null){
  ids=[...new Set(ids)];
  const seq=++lexSeq;activeStrong=ids[0];window.strongAssistant?.select(ids,context);
  const panel=$('#lexicon'), content=$('#lexContent');panel.classList.add('open');content.textContent='Chargement du lexique…';content.setAttribute('aria-busy','true');
  panel.scrollTop=0;content.scrollTop=0;
  try{
    const study=Object.assign({},...(await Promise.all([...new Set(ids.map(id=>id[0]+Math.floor(parseInt(id.slice(1))/100)))].map(b=>data('study-'+b))))); const con=Object.fromEntries(ids.map(id=>[id,study[id]?.refs||[]])), renderings=Object.fromEntries(ids.map(id=>[id,study[id]?.renderings||[]]));
    let markup='';
    if(context?.word||context?.ref)markup+=`<section class="lex-selection"><span class="label">MOT SÉLECTIONNÉ</span>${context.word?`<strong>${esc(context.word)}</strong>`:''}${context.ref?`<span>${esc(refName(context.ref))}</span>`:''}</section>`;
    if(ids.length>1)markup+=`<nav class="lex-jump" aria-label="Entrées Strong">${ids.map((id,i)=>`<button type="button" data-lex-jump="lex-group-${i}">${esc(id)}</button>`).join('')}</nav>`;
    for(const [groupIndex,id] of ids.entries()){
      const bucket=id[0]+Math.floor(parseInt(id.slice(1))/100);
      const [chunk,french]=await Promise.all([data('lex-'+bucket),data('lex-fr-'+bucket).catch(()=>({}))]);
      if(seq!==lexSeq)return;
      const entries=chunk[id], total=(con[id]||[]).length;
      markup+=`<section class="lex-group" id="lex-group-${groupIndex}" aria-label="Entrée ${esc(id)}"><div class="lex-group-head"><span class="pill">${esc(id)}</span><span class="lex-language">${id[0]==='G'?'Grec':'Hébreu / araméen'}</span><span class="lex-count">${total.toLocaleString('fr-FR')} verset${total!==1?'s':''}</span></div>`;
      if(!entries?.length){markup+=`<p class="lex-missing">Entrée ${esc(id)} indisponible.</p></section>`;continue}
      const visible=displayEntries(id,entries,french[id],context);
      for(const [variantIndex,{e,translated,credit}] of visible.entries()){
        markup+=`<article class="lex-entry">${visible.length>1?`<div class="lex-variant">Variante ${variantIndex+1} sur ${visible.length} · ${esc(e.variant)}</div>`:''}
          <div class="lex-lemma-head"><h2 class="lemma" dir="${id[0]==='H'?'rtl':'ltr'}" lang="${id[0]==='G'?'grc':'he'}">${esc(e.lemma)}</h2><div class="trans">${esc(e.trans)}</div></div>
          <div class="lex-fr-section"><h3>Traduction française</h3><div class="fr" lang="fr">${translated&&translated.variant===e.variant?`<div class="lex-brief"><h4>Sens en bref</h4><p>${esc(briefFrenchSense(translated)||"Sens bref indisponible.")}</p></div><h4 class="lex-definition-heading">Définition détaillée</h4><p class="definition">${esc(translated.definition_fr)}</p><small>${credit||frenchDefinitionCredit(translated)}</small>`:'Traduction non chargée. Vérifiez la connexion ou téléchargez la nouvelle version pour lire hors ligne.'}</div></div>
          <details class="lex-details lex-original"><summary>Définition originale en anglais</summary><div class="lex-original-body" lang="en"><strong>${esc(e.gloss)}</strong><p class="definition">${esc(e.definition)}</p></div></details></article>`;
      }
      markup+=frequentRenderings(id,renderings);
      markup+=`<section class="lex-concordance"><div class="lex-section-heading"><h3>Concordance</h3><span>${total.toLocaleString('fr-FR')} versets</span></div><p class="lex-caption">${total?'Premiers versets de la concordance biblique.':'Aucun verset dans la concordance locale.'}</p><div id="occ-${esc(id)}"></div><button class="allocc" data-id="${esc(id)}">Voir tous les versets <span aria-hidden="true">→</span></button></section><p class="credit">${id[0]==='G'?'STEPBible · TBESG · CC BY 4.0':'James Strong / Open Scriptures · CC BY-SA 3.0'}</p></section>`;
    }
    content.innerHTML=markup;
    if(seq!==lexSeq)return;const texts=new Map(ids.flatMap(id=>study[id]?.preview||[]));
    for(const id of ids){const el=document.getElementById('occ-'+id);if(el)el.innerHTML=(con[id]||[]).slice(0,5).map(r=>`<button class="occurrence" data-ref="${esc(r)}"><strong>${esc(refName(r))}</strong><span>${esc(texts.get(r)||'')}</span></button>`).join('')}
  }catch(e){if(seq===lexSeq)content.textContent=e.message}
  finally{if(seq===lexSeq)content.removeAttribute('aria-busy')}
}
$('#lexContent').addEventListener('click',e=>{const b=e.target.closest('[data-lex-jump]');if(!b)return;document.getElementById(b.dataset.lexJump)?.scrollIntoView({block:'start',behavior:'auto'})});
function renderResults(){ $('#resultList').innerHTML=resultRows.slice(0,limit).map(([r,t])=>`<button class="result" data-ref="${r}"><strong>${esc(refName(r))}</strong><span>${esc(t)}</span></button>`).join('');$('#more').hidden=limit>=resultRows.length;}
async function search(q){q=q.trim();if(!q)return;if(!books.length){notify('Le texte biblique est encore en cours de chargement.');return;}try{const strong=q.toUpperCase().match(/^([GH])0*(\d+)([A-Z]*)$/);if(strong){const id=strong[1]+Number(strong[2])+strong[3];const [con,index]=await Promise.all([data('concordance'),data('search')]);const refs=new Set(con[id]||[]);resultRows=index.filter(([r])=>refs.has(r));entry([id])}else{const ref=q.match(/^(.+?)\s+(\d+)(?:\s*[:.]\s*(\d+))?$/);if(ref){const b=books.find(b=>norm(b.name)===norm(ref[1])||norm(b.id)===norm(ref[1]));if(b&&Number(ref[2])>0&&Number(ref[2])<=b.chapters){const vs=await data(b.id);if(ref[3]&&!vs.some(v=>v.chapter===+ref[2]&&v.verse===+ref[3]))return notify('Ce verset n’existe pas dans cette édition.');return read(b.id,+ref[2],+ref[3]||0)}}searchRows=await data('search');const nq=norm(q);resultRows=searchRows.filter(([r,t])=>norm(t).includes(nq))}limit=50;$('#reading').hidden=true;$('#results').hidden=false;$('#resultCount').textContent=resultRows.length+' versets pour « '+q+' »';renderResults()}catch(e){notify(e.message)}}
$('#searchForm').onsubmit=e=>{e.preventDefault();search($('#query').value)};$('#book').onchange=()=>read($('#book').value,1);$('#chapter').onchange=()=>read(book,$('#chapter').value);$('#back').onclick=()=>{$('#reading').hidden=false;$('#results').hidden=true};$('#more').onclick=()=>{limit+=50;renderResults()};
function move(d){if(!books.length)return;let i=books.findIndex(b=>b.id===book),c=chapter+d;if(c<1){i--;c=books[i]?.chapters}if(c>books[i]?.chapters){i++;c=1}if(books[i])read(books[i].id,c)}$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);

// Direction-locked swipe: preserve native vertical scroll and pinch zoom.
(() => {
  const reading = $('#reading');
  reading.style.touchAction = 'pan-y pinch-zoom';
  let start = null, suppressClickUntil = 0;
  const blocked = () => reading.hidden || document.querySelector('dialog[open]') ||
    (innerWidth < 901 && $('#lexicon').classList.contains('open')) ||
    Boolean(window.getSelection()?.toString());
  reading.addEventListener('touchstart', e => {
    start = null;
    suppressClickUntil = 0;
    if (e.touches.length !== 1 || blocked() ||
        e.target.closest('input, textarea, select, a, [contenteditable], button:not(.word):not(.carnet-trigger)')) return;
    const t = e.touches[0];
    if (t.clientX < 12 || t.clientX > innerWidth - 12) return;
    start = {id:t.identifier, x:t.clientX, y:t.clientY, ref:book+'.'+chapter, axis:null};
  }, {passive:true});
  reading.addEventListener('touchmove', e => {
    if (!start) return;
    const t = e.touches[0];
    if (e.touches.length !== 1 || t.identifier !== start.id || blocked()) {start=null;return;}
    const x = Math.abs(t.clientX-start.x), y = Math.abs(t.clientY-start.y);
    if (!start.axis) {
      if (x >= 10 && x > 1.15*y) start.axis='horizontal';
      else if (y >= 12 && y >= x) {start=null;return;}
    }
    if (start.axis==='horizontal' && e.cancelable) e.preventDefault();
  }, {passive:false});
  reading.addEventListener('touchcancel', () => {start=null;}, {passive:true});
  reading.addEventListener('touchend', e => {
    const s=start;
    start=null;
    if (!s || e.touches.length || blocked() || s.ref !== book+'.'+chapter) return;
    const t=Array.from(e.changedTouches).find(t=>t.identifier===s.id);
    if (!t) return;
    const dx=t.clientX-s.x, dy=t.clientY-s.y;
    if (Math.abs(dx)<42 || Math.abs(dx)<1.25*Math.abs(dy)) return;
    if (e.cancelable) e.preventDefault();
    suppressClickUntil=performance.now()+400;
    const direction=dx<0?1:-1;
    if (!(direction===1?$('#next'):$('#prev')).disabled) move(direction);
  }, {passive:false});
  reading.addEventListener('click', e => {
    if (performance.now()<suppressClickUntil) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  }, true);
})();

$('#larger').onclick=()=>window.logosPreferences.adjustSize(1);$('#smaller').onclick=()=>window.logosPreferences.adjustSize(-1);
document.addEventListener('click',e=>{let w=e.target.closest('[data-strong]');if(w){document.querySelectorAll('.word.active').forEach(x=>x.classList.remove('active'));w.classList.add('active');const verse=Number(w.closest('.verse')?.id.slice(1));entry(w.dataset.strong.split(','),{word:w.textContent.trim(),ref:`${book}.${chapter}.${verse}`})}let r=e.target.closest('[data-ref]');if(r)navigateRef(r.dataset.ref);let a=e.target.closest('.allocc');if(a){$('#query').value=a.dataset.id;search(a.dataset.id);if(innerWidth<901)$('#lexicon').classList.remove('open')}});
$('#closeLex').onclick=()=>$('#lexicon').classList.remove('open','ai-expanded');$('#closeInfo').onclick=()=>$('#info').close();function info(html){$('#infoContent').innerHTML=html;$('#info').showModal()}
$('#sources').onclick=()=>info(`<h2>Une annexe pour étudier</h2><p>Texte français : Louis Segond 1910, domaine public.</p><p>Numéros Strong affectés en 2026 par “Concordances et Traductions de la Bible” (<a href="https://concordance.bible" target="_blank" rel="noopener">concordance.bible</a>).</p><p>Grec : <a href="https://github.com/STEPBible/STEPBible-Data">STEPBible TBESG</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Hébreu : James Strong, édition numérique <a href="https://github.com/openscriptures/strongs">Open Scriptures</a>, contributions David Troidl et David Instone-Brewer, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Les adaptations du lexique hébreu conservent cette licence.</p><p>Modifications : conversion JSON, indexation et traduction automatique anglais → français. Révision ciblée du 9 novembre 2026 avec OPUS-MT TC big EN-FR ; gloses courtes et résumés ajoutés. Ces traductions ne sont pas révisées et ne sont pas des traductions officielles des fournisseurs. Les variantes grecques restent distinctes ; les textes originaux sont conservés. Les résumés brefs mêlent extractions automatiques et résumés éditoriaux assistés par IA; ils ne constituent pas une révision scientifique. Le rapport d’audit détaillé est disponible dans <a href="./AUDIT-GLOSSAIRE-2026-12-02.md">docs/AUDIT-GLOSSAIRE-2026-12-02.md</a>.</p><p>Contrôles structurels : 66 livres, 1 189 chapitres. Les associations ne constituent pas une validation linguistique exhaustive. Cinq versets non balisés : Néhémie 7:68, Luc 17:36, Actes 8:37, 15:34 et 24:7. Les segments sans texte français ne sont pas affichés comme mots cliquables.</p><p><a href="./SOURCES.md">Rapport et attributions complets</a> · <a href="./data/lexicon-hebrew-source.json" download>Lexique hébreu et données réutilisables</a></p><p>Les catégories, versets enregistrés et notes restent dans ce navigateur. Exportez votre carnet pour en garder une copie ou le transférer sur un autre appareil.</p>`);
let installPrompt;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});$('#install').onclick=async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null}else info('<h2>Installer Logos</h2><p><strong>iPhone / iPad :</strong> ouvrez cette adresse dans Safari, puis Partager → Sur l’écran d’accueil.</p><p><strong>Android :</strong> dans Chrome, ouvrez le menu puis « Installer l’application » ou « Ajouter à l’écran d’accueil ».</p><p>Sur ordinateur, utilisez l’icône d’installation dans la barre d’adresse si votre navigateur la propose.</p><p>Pour la lecture sans connexion, utilisez ensuite « Télécharger pour lire hors ligne » dans l’application.</p>')};
$('#offline').onclick=async()=>{const btn=$('#offline');btn.disabled=true;try{if(!('serviceWorker'in navigator))throw Error('Le hors connexion n’est pas disponible dans ce navigateur.');await navigator.serviceWorker.ready;const assets=await fetch('./offline-assets.json',{cache:'no-store'}).then(r=>r.json());const c=await caches.open('logos-data-fr-v48');let n=0;for(const u of assets){const response=await fetch(u,{cache:'reload'});if(!response.ok)throw Error('Téléchargement interrompu. Réessayez avec une connexion stable.');await c.put(u,response);$('#offlineStatus').textContent=++n+' / '+assets.length;btn.textContent='Téléchargement… '+Math.round(n/assets.length*100)+' %'}await c.put('./offline-complete',new Response('yes'));btn.textContent='✓ Hors ligne · actualiser';$('#offlineStatus').textContent='Bible et lexiques enregistrés sur cet appareil.';notify('Téléchargement terminé : lecture hors connexion prête.')}catch(e){notify(e.message);btn.textContent='↓ Réessayer le téléchargement'}finally{btn.disabled=false}};
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(()=>{});
(async()=>{try{books=await data('books');$('#book').innerHTML=books.map((b,i)=>`<option value="${b.id}">${b.name}</option>`).join('');const linked=location.hash.slice(1);const saved=getReadingPosition();const useSaved=!linked||linked===saved?.ref;const m=(linked||(typeof saved?.ref==='string'?saved.ref:'')).match(/^([\w]+)\.(\d+)\.(\d+)$/);if(m&&books.some(b=>b.id===m[1]&&+m[2]<=b.chapters&&+m[2]>0)){book=m[1];chapter=+m[2];selected=+m[3]}const restoreY=useSaved&&m&&saved?.ref===m[0]&&Number.isFinite(saved.y)&&saved.y>=0?saved.y:null;await read(book,chapter,selected,restoreY);if('serviceWorker'in navigator){const c=await caches.open('logos-data-fr-v48');if(await c.match('./offline-complete')){$('#offline').textContent='✓ Hors ligne · actualiser';$('#offlineStatus').textContent='Bible et lexiques enregistrés.'}}}catch(e){$('#verses').textContent='Impossible de charger le texte : '+e.message;console.error(e)}})();
