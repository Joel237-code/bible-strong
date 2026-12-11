(() => {
  const by=id=>document.getElementById(id);
  const nav=document.querySelector('.primary-nav'), lex=by('lexicon'), results=by('results'), query=by('query');
  const settings=by('navSettings'), tools=by('settingsTools');
  const legacy=by('legacyTools');
  while(legacy.firstChild)tools.append(legacy.firstChild);
  legacy.remove();
  // A backdrop-filter ancestor becomes the containing block of fixed descendants.
  // Keep the mobile dock directly under body, outside the frosted sidebar.
  const dockAnchor=document.createComment('desktop navigation position');
  nav.before(dockAnchor);
  const mobileDock=matchMedia('(max-width:900px)');
  function placeDock(){
    if(mobileDock.matches){if(nav.parentNode!==document.body)document.body.append(nav)}
    else if(nav.parentNode!==dockAnchor.parentNode)dockAnchor.after(nav);
  }
  placeDock();
  if(mobileDock.addEventListener)mobileDock.addEventListener('change',placeDock);
  else mobileDock.addListener(placeDock);
  let focusBeforePanel=null;
  function active(id){const title=({navRead:'Bible',navSearch:'Recherche',openAssistant:'Assistant IA',navCarnet:'Carnet',navMore:'Plus'})[id]||'Bible';if(by('screenTitle').textContent!==title)by('screenTitle').textContent=title;for(const b of nav.querySelectorAll('button')){if(b.id===id){if(b.getAttribute('aria-current')!=='page')b.setAttribute('aria-current','page')}else if(b.hasAttribute('aria-current'))b.removeAttribute('aria-current')}}
  function refresh(){const sheet=lex.classList.contains('open')&&!lex.classList.contains('ai-open');const backdrop=by('glassBackdrop');if(backdrop.hidden===sheet)backdrop.hidden=!sheet;if(settings.open){active('navMore');return}if(document.querySelector('dialog.carnet[open]')){active('navCarnet');return}if(lex.classList.contains('open')&&lex.classList.contains('ai-open')){active('openAssistant');return}active(results.hidden?'navRead':'navSearch')}
  function closePanel(){lex.classList.remove('open','ai-expanded')}
  by('navRead').onclick=()=>{closePanel();by('back').click();active('navRead');by('mainContent').focus({preventScroll:true})};
  by('navSearch').onclick=()=>{closePanel();by('reading').hidden=true;results.hidden=false;active('navSearch');window.scrollTo(0,0);query.focus({preventScroll:true})};
  by('navCarnet').onclick=()=>{closePanel();window.bibleCarnet.show();refresh()};
  by('navMore').onclick=()=>{closePanel();settings.showModal();refresh()};
  by('closeNavSettings').onclick=()=>settings.close();
  for(const id of ['install','sources'])by(id).addEventListener('click',()=>settings.close(),{capture:true});
  settings.addEventListener('close',refresh);
  const obs=new MutationObserver(records=>{for(const r of records){if(r.target===lex&&r.attributeName==='class'){const wasOpen=(r.oldValue||'').split(' ').includes('open');const isOpen=lex.classList.contains('open');if(!wasOpen&&isOpen){focusBeforePanel=document.activeElement;if(innerWidth<=900||lex.classList.contains('ai-open'))by('closeLex').focus({preventScroll:true})}else if(wasOpen&&!isOpen&&lex.contains(document.activeElement)){if(focusBeforePanel?.isConnected)focusBeforePanel.focus({preventScroll:true});else by('navRead').focus({preventScroll:true})}}}refresh()});
  obs.observe(lex,{attributes:true,attributeFilter:['class'],attributeOldValue:true});
  obs.observe(results,{attributes:true,attributeFilter:['hidden']});
  new MutationObserver(records=>{if(records.some(r=>r.target.tagName==='DIALOG'))refresh()}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')&&lex.classList.contains('open')){closePanel();refresh()}});
  query.addEventListener('focus',()=>active('navSearch'));
  by('glassBackdrop').onclick=()=>{closePanel();refresh()};
  by('themeQuick').onclick=()=>window.logosPreferences.toggleTheme();
  refresh();
})();