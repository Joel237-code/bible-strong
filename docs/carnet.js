(() => {
  const storageKey = 'bible-strong-carnet-v1';
  const own = (object, key) => Object.hasOwn(object, key);
  const validRef = ref => /^[A-Za-z0-9]+\.[1-9]\d{0,2}\.[1-9]\d{0,2}$/.test(ref);
  const suggested = ['Prière', 'Foi', 'À étudier'];
  const colors = {yellow: 'Jaune', green: 'Vert', blue: 'Bleu', pink: 'Rose', purple: 'Violet'};
  const fresh = () => ({version: 1, categories: [], verses: {}});
  function validate(value) {
    if (value?.version !== 1 || !Array.isArray(value.categories) ||
        !value.verses || typeof value.verses !== 'object' || Array.isArray(value.verses)) {
      throw Error('Ce fichier n’est pas une sauvegarde Bible Strong compatible.');
    }
    const categories = [...new Set(value.categories.map(name => {
      if (typeof name !== 'string' || !name.trim() || name.length > 80) throw Error('Catégorie invalide.');
      return name.trim();
    }))];
    const verses = {};
    for (const [ref, item] of Object.entries(value.verses)) {
      if (!validRef(ref) || !Array.isArray(item?.categories) ||
          !item.categories.every(name => categories.includes(name)) ||
          typeof item.note !== 'string') throw Error('Verset ou note invalide.');
      verses[ref] = {categories: [...new Set(item.categories)], note: item.note};
      if (item.color !== undefined) {
        if (item.color !== null && (typeof item.color !== 'string' || !own(colors, item.color))) {
          throw Error('Couleur de surlignage invalide.');
        }
        verses[ref].color = item.color;
      }
    }
    return {version: 1, categories, verses};
  }
  const load = () => {
    const raw = localStorage.getItem(storageKey);
    return raw ? validate(JSON.parse(raw)) : fresh();
  };
  const clone = value => JSON.parse(JSON.stringify(value));
  const element = (tag, value) => {
    const node = document.createElement(tag);
    if (value !== undefined) node.textContent = value;
    return node;
  };
  const button = (label, action) => {
    const node = element('button', label);
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  };
  const dialog = element('dialog');
  dialog.className = 'carnet';
  dialog.setAttribute('aria-labelledby', 'carnet-title');
  document.body.append(dialog);
  const status = element('p');
  status.setAttribute('role', 'status');
  let filters={query:'',category:'',mode:'all'}, view='list', returnToList=false;
  function frame(title) {
    const heading = element('h2', title);
    heading.id = 'carnet-title';
    status.textContent = '';
    const head=element('div');head.className='carnet-head';const close=button('×',()=>dialog.close());close.setAttribute('aria-label','Fermer le carnet');head.append(heading,close);dialog.replaceChildren(head,status);dialog.dataset.view=view;
    if (!dialog.open) dialog.showModal();
  }
  function report(error) {
    status.textContent = error.message || 'Impossible d’accéder au carnet sur cet appareil.';
  }
  const update = change => {
    const state = load();
    change(state);
    localStorage.setItem(storageKey, JSON.stringify(validate(state)));
    paintHighlights(state);
  };
  function edit(ref) {
    returnToList=dialog.open&&view==='list';view='edit';frame(refName(ref));
    const back=button(returnToList?'← Mes versets':'← Annuler',()=>returnToList?show():dialog.close());back.className='carnet-back';dialog.append(back);
    try {
      const state = load();
      const selected = new Set(state.verses[ref]?.categories || []);
      const categories = element('fieldset');categories.className='carnet-categories';
      categories.append(element('legend', 'Enregistrer dans les catégories'));
      const addChoice = name => {
        const label = element('label');
        const checkbox = element('input');
        checkbox.type = 'checkbox';
        checkbox.checked = selected.has(name);
        checkbox.onchange = () => checkbox.checked ? selected.add(name) : selected.delete(name);
        label.append(checkbox, document.createTextNode(' ' + name));
        categories.append(label);
        return checkbox;
      };
      const choices = new Map([...new Set([...suggested, ...state.categories])].map(name => [name, addChoice(name)]));
      const name = element('input');
      name.maxLength = 80;
      name.placeholder = 'Nouvelle catégorie';
      name.setAttribute('aria-label', 'Nouvelle catégorie');
      const add = () => {
        const value = name.value.trim();
        if (!value) return;
        if (!choices.has(value)) choices.set(value, addChoice(value));
        choices.get(value).checked = true;
        selected.add(value);
        name.value = '';
      };
      const noteLabel = element('label', 'Note personnelle');
      const note = element('textarea');
      note.rows = 5;
      note.value = state.verses[ref]?.note || '';
      noteLabel.append(note);
      const colorLabel = element('fieldset');
      colorLabel.className = 'highlight-palette';
      colorLabel.append(element('legend', 'Surlignage'));
      let selectedColor = state.verses[ref]?.color || '';
      for (const [value, label] of [['', 'Aucun'], ...Object.entries(colors)]) {
        const choice = element('label');
        if (value) choice.dataset.highlight = value;
        const option = element('input');
        option.type = 'radio';
        option.name = 'highlight-color';
        option.value = value;
        option.checked = selectedColor === value;
        option.onchange = () => { selectedColor = value; };
        choice.append(option, document.createTextNode(label));
        colorLabel.append(choice);
      }
      const categoryInput=element('div');categoryInput.className='carnet-category-input';categoryInput.append(name,button('Ajouter',add));const actions=element('div');actions.className='carnet-edit-actions';
      const save=button('Enregistrer', () => {
          try {
            add();
            update(current => {
              current.categories = [...new Set([...current.categories, ...selected])];
              if (selected.size || note.value.trim() || selectedColor) {
                current.verses[ref] = {categories: [...selected], note: note.value.trim(), color: selectedColor || null};
              } else {
                delete current.verses[ref];
              }
            });
            if(returnToList)show();else dialog.close();
            notify('Verset mis à jour.');
          } catch (error) { report(error); }
        });save.className='carnet-primary';actions.append(save);dialog.append(colorLabel,categories,categoryInput,noteLabel,actions);
      if(state.verses[ref]){const remove=button('Retirer du carnet',()=>{if(!confirm('Supprimer la note, les catégories et le surlignage de ce verset ?'))return;try{update(current=>{delete current.verses[ref]});if(returnToList)show();else dialog.close();notify('Verset retiré du carnet.')}catch(error){report(error)}});remove.className='carnet-danger';actions.append(remove)}
      const preview=element('p','Chargement du verset…');preview.className='carnet-scripture';back.after(preview);const [id,c,v]=ref.split('.');data(id).then(rows=>{const row=rows.find(x=>x.chapter===+c&&x.verse===+v);preview.textContent=row?.tokens?.map(t=>t.text).join('')||'Texte indisponible.'}).catch(()=>{preview.textContent='Texte indisponible hors connexion.'});
    } catch (error) { report(error); }
  }
  function merge(current, incoming) {
    current.categories = [...new Set([...current.categories, ...incoming.categories])];
    for (const [ref, item] of Object.entries(incoming.verses)) {
      if (!own(current.verses, ref)) {
        current.verses[ref] = clone(item);
        continue;
      }
      const existing = current.verses[ref];
      existing.categories = [...new Set([...existing.categories, ...item.categories])];
      if (own(item, 'color')) existing.color = item.color;
      const separator = '\n\n— Note importée —\n';
      if (item.note && !existing.note.split(separator).includes(item.note)) {
        existing.note = [existing.note, item.note].filter(Boolean).join(separator);
      }
    }
  }
  function show() {
    view='list';frame('Mon carnet');
    try {
      const state = load();
      const exportButton = button('Exporter', () => {
        try {
          const url = URL.createObjectURL(new Blob([JSON.stringify(load(), null, 2)], {type: 'application/json'}));
          const link = element('a');
          link.href = url;
          link.download = 'bible-strong-mes-versets.json';
          document.body.append(link);
          link.click();
          link.remove();
          setTimeout(() => URL.revokeObjectURL(url), 30000);
        } catch (error) { report(error); }
      });
      const file = element('input');
      file.type = 'file';
      file.accept = '.json,application/json';
      file.hidden = true;
      file.onchange = async () => {
        try {
          if (!file.files[0]) return;
          const incoming = validate(JSON.parse(await file.files[0].text()));
          for (const ref of Object.keys(incoming.verses)) {
            const [id, chapter, verse] = ref.split('.');
            const bookInfo = books.find(book => book.id === id);
            if (!bookInfo || +chapter > bookInfo.chapters || +verse > 176) throw Error('Référence inconnue dans la sauvegarde.');
          }
          update(current => merge(current, incoming));
          show();
          status.textContent = 'Sauvegarde importée.';
        } catch (error) { report(error); }
        finally { file.value = ''; }
      };
      const entries=Object.entries(state.verses);
      const intro=element('p','Vos versets, notes et surlignages restent sur cet appareil.');intro.className='carnet-intro';
      const stats=element('div');stats.className='carnet-stats';
      for(const [count,label] of [[entries.length,'Versets'],[entries.filter(([,x])=>x.note.trim()).length,'Notes'],[state.categories.length,'Catégories']]){const box=element('div');box.append(element('strong',String(count)),element('span',label));stats.append(box)}
      const tools=element('div');tools.className='carnet-tools';tools.append(exportButton,button('Importer',()=>file.click()),file);
      const controls=element('div');controls.className='carnet-filters';
      const search=element('input');search.type='search';search.placeholder='Rechercher une référence ou une note';search.setAttribute('aria-label','Rechercher dans le carnet');search.value=filters.query;
      const category=element('select');category.setAttribute('aria-label','Filtrer par catégorie');
      const option=(value,label)=>{const o=element('option',label);o.value=value;return o};
      // Use indexed category values so names cannot collide with reserved filters.
      category.append(option('','Toutes les catégories'),option('none','Sans catégorie'));
      for(const [i,name] of state.categories.entries())category.append(option('c'+i,name));
      if(!['','none',...state.categories.map((_,i)=>'c'+i)].includes(filters.category))filters.category='';
      category.value=filters.category;
      const mode=element('select');mode.setAttribute('aria-label','Type de contenu');for(const [v,l] of [['all','Tous les versets'],['notes','Avec une note'],['highlight','Surlignés']])mode.append(option(v,l));mode.value=filters.mode;
      controls.append(search,category,mode);
      const list=element('div');list.className='carnet-list';const count=element('p');count.className='carnet-count';count.setAttribute('aria-live','polite');
      let renderSeq=0;
      function renderList(){
        const seq=++renderSeq;const q=norm(filters.query.trim());
        const visible=entries.filter(([ref,item])=>(!q||norm([ref,refName(ref),item.note,...item.categories].join(' ')).includes(q))&&(!filters.category||(filters.category==='none'?!item.categories.length:item.categories.includes(state.categories[Number(filters.category.slice(1))])))&&(filters.mode==='all'||(filters.mode==='notes'?item.note.trim():item.color)));
        visible.sort(([a],[b])=>{const [ab,ac,av]=a.split('.'),[bb,bc,bv]=b.split('.');return books.findIndex(x=>x.id===ab)-books.findIndex(x=>x.id===bb)||+ac-+bc||+av-+bv});
        count.textContent=visible.length+' / '+entries.length+' versets';list.replaceChildren();
        if(!visible.length){const empty=element('div');empty.className='carnet-empty';empty.append(element('h3',entries.length?'Aucun résultat':'Votre carnet commence ici'),element('p',entries.length?'Modifiez les filtres pour retrouver vos versets.':'Touchez le numéro d’un verset dans la Bible pour l’enregistrer, le surligner ou ajouter une note.'));list.append(empty);return}
        let shown=0;
        function page(){
          if(seq!==renderSeq)return;list.querySelector('.carnet-more')?.remove();
          for(const [ref,item] of visible.slice(shown,shown+30)){
            const row=element('article');row.className='carnet-card';if(item.color)row.dataset.highlight=item.color;
            const head=element('div');head.className='carnet-card-head';
            const open=button(refName(ref),()=>{dialog.close();navigateRef(ref)});open.className='carnet-ref';
            const editBtn=button('Modifier',()=>edit(ref));head.append(open,editBtn);row.append(head);
            if(item.categories.length||item.color){const tags=element('div');tags.className='carnet-tags';for(const name of item.categories)tags.append(element('span',name));if(item.color){const chip=element('span',colors[item.color]);chip.dataset.highlight=item.color;tags.append(chip)}row.append(tags)}
            if(item.note){const details=element('details');details.className='carnet-note-details';details.append(element('summary','Note personnelle'));const note=element('p',item.note);note.className='carnet-note';details.append(note);if(item.note.length<220)details.open=true;row.append(details)}
            list.append(row);
          }
          shown+=30;if(shown<visible.length){const more=button('Afficher la suite',page);more.className='carnet-more';list.append(more)}
        }page();
      }
      search.oninput=()=>{filters.query=search.value;renderList()};category.onchange=()=>{filters.category=category.value;renderList()};mode.onchange=()=>{filters.mode=mode.value;renderList()};
      dialog.append(intro,stats,controls,count,list,tools);renderList();
    } catch (error) { report(error); }
  }
  window.bibleCarnet = {show, async appendAI(ref, ids, text) {
    if (!validRef(ref) || typeof text !== 'string' || !text.trim()) throw Error('Note invalide.');
    const [id,c,v] = ref.split('.');
    const verses = await data(id);
    if (!verses.some(row => row.chapter === +c && row.verse === +v)) throw Error('Verset introuvable.');
    const addition = '— Étude IA · ' + ids.join(', ') + ' —\n' + text;
    update(current => {
      const entry = current.verses[ref] || {categories: [], note: ''};
      if (!entry.note.includes(addition)) entry.note = [entry.note, addition].filter(Boolean).join('\n\n');
      current.verses[ref] = entry;
    });
  }};
  // Le carnet est désormais accessible depuis la navigation principale.
  const verses = document.querySelector('#verses');
  function paintHighlights(state) {
    for (const trigger of verses.querySelectorAll('.carnet-trigger')) {
      const verse = trigger.closest('.verse');
      const color = state.verses[trigger.dataset.carnetRef]?.color;
      if (color) verse.dataset.highlight = color;
      else delete verse.dataset.highlight;
    }
  }
  function enableVerseMenus() {
    for (const number of verses.querySelectorAll('span.verse-number')) {
      const ref = [book, chapter, number.textContent].join('.');
      const trigger = button(number.textContent, () => edit(ref));
      trigger.className = 'verse-number carnet-trigger';
      trigger.dataset.carnetRef = ref;
      trigger.setAttribute('aria-label', 'Surligner, enregistrer ou annoter ' + refName(ref));
      number.replaceWith(trigger);
    }
    try { paintHighlights(load()); } catch { /* Le menu affiche les erreurs du carnet. */ }
  }
  new MutationObserver(enableVerseMenus).observe(verses, {childList: true});
  enableVerseMenus();
})();
