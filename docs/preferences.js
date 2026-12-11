(() => {
  const key='logos-reading-preferences-v1', root=document.documentElement;
  const defaults={theme:'light',size:21,font:'serif',spacing:'comfortable',underlines:true};
  const media=matchMedia('(prefers-color-scheme: dark)');
  function validate(v){v=v&&typeof v==='object'?v:{};return {
    theme:['light','dark','system','sepia'].includes(v.theme)?v.theme:defaults.theme,
    size:Number.isFinite(v.size)?Math.max(16,Math.min(31,Math.round(v.size))):defaults.size,
    font:['serif','sans'].includes(v.font)?v.font:defaults.font,
    spacing:['compact','comfortable','wide'].includes(v.spacing)?v.spacing:defaults.spacing,
    underlines:typeof v.underlines==='boolean'?v.underlines:true
  }}
  let state={...defaults};try{state=validate(JSON.parse(localStorage.getItem(key)))}catch{}
  let sync=()=>{};
  function apply(){const theme=state.theme==='system'?(media.matches?'dark':'light'):state.theme;root.dataset.theme=theme;root.dataset.readingFont=state.font;root.dataset.readingSpacing=state.spacing;root.dataset.strongUnderlines=String(state.underlines);root.style.setProperty('--size',state.size+'px');document.querySelector('meta[name=theme-color]')?.setAttribute('content',theme==='dark'?'#192823':theme==='sepia'?'#e6d9bb':'#234d45');const quick=document.getElementById('themeQuick');if(quick){quick.textContent=theme==='dark'?'☀':'☾';quick.setAttribute('aria-label',theme==='dark'?'Activer le thème clair':'Activer le thème sombre');quick.setAttribute('aria-pressed',String(theme==='dark'))}sync()}
  function set(patch){state=validate({...state,...patch});try{localStorage.setItem(key,JSON.stringify(state))}catch{}apply()}
  window.logosPreferences={adjustSize(delta){set({size:state.size+delta})},toggleTheme(){set({theme:root.dataset.theme==='dark'?'light':'dark'})}};
  apply();media.addEventListener?.('change',()=>{if(state.theme==='system')apply()});
  document.addEventListener('DOMContentLoaded',()=>{
    const host=document.getElementById('readingPreferences');if(!host)return;
    const node=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e};
    host.append(node('h3','Apparence et lecture'));
    const controls={};
    function select(field,label,options){const wrap=node('label',label),s=node('select');for(const [v,t] of options){const o=node('option',t);o.value=v;s.append(o)}s.onchange=()=>set({[field]:s.value});wrap.append(s);host.append(wrap);controls[field]=s}
    select('theme','Thème',[['light','Clair'],['dark','Sombre'],['sepia','Sépia'],['system','Suivre l’appareil']]);
    select('font','Police du texte biblique',[['serif','Classique — avec empattements'],['sans','Moderne — sans empattements']]);
    select('spacing','Interligne',[['compact','Compact'],['comfortable','Confortable'],['wide','Aéré']]);
    const size=node('label','Taille du texte');const output=node('output');const slider=node('input');slider.type='range';slider.min=16;slider.max=31;slider.step=1;slider.oninput=()=>set({size:Number(slider.value)});size.append(output,slider);host.append(size);
    const line=node('label','Souligner les mots Strong');line.className='preference-check';const checkbox=node('input');checkbox.type='checkbox';checkbox.onchange=()=>set({underlines:checkbox.checked});line.prepend(checkbox);host.append(line);
    const preview=node('p','Au commencement, Dieu créa les cieux et la terre.');preview.className='reading-preview';host.append(preview);
    const reset=node('button','Rétablir les réglages par défaut');reset.type='button';reset.onclick=()=>set(defaults);host.append(reset);
    sync=()=>{for(const [k,s] of Object.entries(controls))s.value=state[k];slider.value=state.size;output.textContent=state.size+' px';checkbox.checked=state.underlines;document.getElementById('smaller').disabled=state.size<=16;document.getElementById('larger').disabled=state.size>=31};apply();
  });
})();