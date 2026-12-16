const SHELL='logos-shell-fr-v93', DATA='logos-data-fr-v48';
const ASSETS=['./','./index.html','./style.css','./app.js','./carnet.js','./assistant.js','./assistant.css','./assistant-studio.css','./studio.css','./navigation.js','./preferences.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const VERSIONED_ASSETS=["./preferences.js?v=93","./style.css?v=93","./assistant.css?v=93","./assistant-studio.css?v=93","./studio.css?v=93","./app.js?v=93","./carnet.js?v=93","./assistant.js?v=93","./navigation.js?v=93"];
const UPDATED_DATA=[...new Set(["Gen", "Exod", "Lev", "Num", "Deut", "Josh", "Judg", "Ruth", "1Sam", "2Sam", "1Kgs", "2Kgs", "1Chr", "2Chr", "Ezra", "Neh", "Esth", "Job", "Ps", "Prov", "Eccl", "Song", "Isa", "Jer", "Lam", "Ezek", "Dan", "Hos", "Joel", "Amos", "Obad", "Jonah", "Mic", "Nah", "Hab", "Zeph", "Hag", "Zech", "Mal", "Matt", "Mark", "Luke", "John", "Acts", "Rom", "1Cor", "2Cor", "Gal", "Eph", "Phil", "Col", "1Thess", "2Thess", "1Tim", "2Tim", "Titus", "Phlm", "Heb", "Jas", "1Pet", "2Pet", "1John", "2John", "3John", "Jude", "Rev", "concordance", "renderings-fr"].concat(['Exod','Prov','Jer','Zech','Job','concordance','renderings-fr','lex-fr-G30','lex-fr-G41','lex-fr-G60','lex-fr-G61','lex-fr-G64','lex-fr-G97','lex-fr-H0','lex-fr-H1','lex-fr-H36','lex-fr-H51','lex-fr-H81','lex-fr-G12','lex-fr-G18','lex-fr-G21','lex-fr-G22','lex-fr-G23','lex-fr-G24','lex-fr-H64','lex-fr-H71','lex-fr-H78','lex-fr-G0','lex-fr-G2','lex-fr-G3','lex-fr-G5','lex-fr-G6','lex-fr-G7','lex-fr-G10','lex-fr-G11','lex-fr-G15','lex-fr-G17','lex-fr-G19','lex-fr-G20','lex-fr-G25','lex-fr-G26','lex-fr-G27','Gal','Rom','1Thess','Gen','Judg','Eccl','Isa','2Chr','lex-fr-G55','lex-fr-G46','lex-fr-G45','lex-fr-G44','lex-fr-G39','lex-fr-G36','lex-fr-G34','lex-fr-G31','lex-fr-G29','lex-fr-G28','lex-fr-H42','lex-fr-H38','lex-fr-H35','lex-fr-H22','lex-fr-H21','lex-fr-H20','lex-fr-H18','lex-fr-H17','lex-fr-H16','lex-fr-H14','lex-fr-H12','lex-fr-H11','lex-fr-H9','lex-fr-H7','lex-fr-H4','lex-fr-H2','french-audit-corrections','lex-fr-G37','lex-fr-G4','lex-fr-G8','lex-fr-G9','lex-fr-G14','lex-fr-G38','lex-fr-G43','lex-fr-G47','lex-fr-G48','lex-fr-G54','lex-fr-G56','lex-fr-G90','lex-fr-G91','lex-fr-G62','lex-fr-G63','lex-fr-G65','lex-fr-G66','lex-fr-G67','lex-fr-G68','lex-fr-G69','lex-fr-G70','lex-fr-G71','lex-fr-G72','lex-fr-G73','lex-fr-G74','lex-fr-G75','lex-fr-G76','lex-fr-G77','lex-fr-G78','lex-fr-G79','lex-fr-G80','lex-fr-G81','lex-fr-G82','lex-fr-G83','lex-fr-G84','lex-fr-G85','lex-fr-G86','lex-fr-G87','lex-fr-G88','lex-fr-G89','lex-fr-G92','lex-fr-G93','lex-fr-G94','lex-fr-G95','lex-fr-G96','lex-fr-G98','lex-G1','lex-G15','lex-G17','lex-G21','lex-G24','lex-G28','lex-G36','lex-G37','lex-G60','lex-G61','lex-G63','lex-G70','lex-G75','lex-G77','lex-G8','lex-G9','lex-G99','lex-H19','Mark','Matt','lex-fr-G1','lex-fr-G99','lex-fr-H19','lex-fr-H69','lex-fr-G33','lex-fr-G49','lex-fr-H10','lex-fr-H13','lex-fr-H15','lex-fr-H3','lex-fr-H5','lex-fr-H6','lex-G20','lex-G44','lex-G52','1Cor','Acts','Col','Heb','John','Luke','Rev','lex-fr-G40','lex-fr-G52','lex-fr-H26','lex-fr-H30','lex-fr-H44','lex-fr-H49','lex-fr-H50','lex-fr-H52','lex-fr-H53','lex-fr-H54','lex-fr-H56','lex-fr-H57','lex-fr-H58','lex-fr-H59','lex-fr-H60','lex-fr-H61','lex-fr-H62','lex-fr-H63','lex-fr-H65','lex-fr-H66','lex-fr-H70','lex-fr-H72','lex-fr-H73','lex-fr-H74','lex-fr-H75','lex-fr-H76','lex-fr-H77','lex-fr-H79','lex-fr-H8','lex-fr-H80','lex-fr-H82','lex-fr-H83','lex-fr-H84','lex-fr-H86','lex-fr-G35','2Cor','Eph','lex-fr-G13','lex-fr-G16','lex-fr-G42','lex-fr-G50','lex-fr-G51','lex-fr-G53','lex-fr-H23','lex-fr-H25','lex-fr-H27','lex-fr-H29','lex-fr-H31','lex-fr-H32','lex-fr-H33','lex-fr-H34','lex-fr-H37','lex-fr-H41','lex-fr-H43','lex-fr-H45','lex-fr-H46','lex-fr-H47','lex-fr-H48','lex-fr-H55','lex-fr-H67','lex-fr-H68','lex-fr-H24']))]
  .map(name=>new Request('./data/'+name+'.json',{cache:'reload'}));
const BRIEF_DATA=["lex-fr-G1","lex-fr-G10","lex-fr-G12","lex-fr-G18","lex-fr-G19","lex-fr-G2","lex-fr-G21","lex-fr-G22","lex-fr-G23","lex-fr-G24","lex-fr-G27","lex-fr-G28","lex-fr-G29","lex-fr-G30","lex-fr-G32","lex-fr-G33","lex-fr-G34","lex-fr-G35","lex-fr-G36","lex-fr-G39","lex-fr-G4","lex-fr-G40","lex-fr-G41","lex-fr-G42","lex-fr-G44","lex-fr-G45","lex-fr-G47","lex-fr-G49","lex-fr-G5","lex-fr-G50","lex-fr-G54","lex-fr-G61","lex-fr-G62","lex-fr-G65","lex-fr-G66","lex-fr-G67","lex-fr-G68","lex-fr-G7","lex-fr-G8","lex-fr-G80","lex-fr-G81","lex-fr-G82","lex-fr-G85","lex-fr-G87","lex-fr-G88","lex-fr-G90","lex-fr-G93","lex-fr-G95","lex-fr-G97","lex-fr-G98","lex-fr-H1","lex-fr-H13","lex-fr-H18","lex-fr-H20","lex-fr-H21","lex-fr-H24","lex-fr-H34","lex-fr-H38","lex-fr-H4","lex-fr-H46","lex-fr-H5","lex-fr-H55","lex-fr-H58","lex-fr-H64","lex-fr-H68","lex-fr-H72","lex-fr-H75","lex-fr-H78","lex-fr-H9"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const shell=await caches.open(SHELL);
  await shell.addAll([...ASSETS,...VERSIONED_ASSETS]);
  const data=await caches.open(DATA);
  // Refresh previously downloaded French lexicons for offline reading.
  for(let i=0;i<BRIEF_DATA.length;i+=6){
    await Promise.allSettled(BRIEF_DATA.slice(i,i+6).map(async name=>{
      const request=new Request('./data/'+name+'.json',{cache:'reload'});
      const response=await fetch(request);
      if(response.ok)await data.put(request,response);
    }));
  }
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(async ks=>{const data=await caches.open(DATA);for(const k of ks.filter(k=>k.startsWith('logos-shell-')&&k!==SHELL)){const old=await caches.open(k);for(const req of await old.keys()){if(new URL(req.url).pathname.includes('/data/')&&!(await data.match(req))){const value=await old.match(req);if(value)await data.put(req,value)}}await caches.delete(k)}}).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith((async()=>{
    const request=e.request,url=new URL(request.url), shell=await caches.open(SHELL);
    // Current shell always wins over old app.js saved by a full offline download.
    const app=await shell.match(request);if(url.searchParams.has('v')&&/\.(js|css)$/.test(url.pathname)){if(app)return app;try{const fresh=await fetch(request,{cache:'reload'});if(fresh.ok)return fresh}catch{}return Response.error()}if(request.mode==='navigate'){try{const fresh=await fetch(request,{cache:'no-store'});if(fresh.ok)return fresh}catch{}if(app)return app;const fallback=await shell.match('./index.html');if(fallback)return fallback}if(app)return app;
    const current=await caches.open(DATA);const isFrench=/\/lex-fr-[GH]\d+\.json$/.test(url.pathname);
    if(isFrench){try{const response=await fetch(request);if(response.ok){await current.put(request,response.clone());return response;}}catch{}}
    const refresh=request.cache==='reload'||request.cache==='no-store'||url.pathname.endsWith('/offline-assets.json');
    if(refresh){try{const response=await fetch(request);if(response.ok)return response;}catch{}}
    const saved=await current.match(request);if(saved)return saved;
    const old=await caches.match(request);if(old)return old;
    try{const response=await fetch(request);if(response.ok&&/\/(?:lex-fr|study)-[GH]\d+\.json$/.test(url.pathname))await current.put(request,response.clone());return response;}
    catch{if(request.mode==='navigate')return await shell.match('./index.html');return Response.error();}
  })());
});



