const C='rafeeq-v101';
const A=['./','./index.html','./data.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./favicon.ico','./icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// كل الطلبات من نفس الأصل: الشبكة أولا ثم الكاش. التنقل: الشبكة أولا ثم index.html من الكاش.
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{
      if(x&&x.ok){const y=x.clone();caches.open(C).then(c=>c.put('./index.html',y)).catch(()=>{});}
      return x;
    }).catch(()=>caches.match('./index.html').then(m=>m||caches.match('./')).then(m=>m||new Response('',{status:504,statusText:'offline'}))));
    return;
  }
  e.respondWith(fetch(r).then(x=>{
    if(x&&x.ok&&x.type==='basic'){const y=x.clone();caches.open(C).then(c=>c.put(r,y)).catch(()=>{});}
    return x;
  }).catch(()=>caches.match(r).then(m=>m||new Response('',{status:504,statusText:'offline'}))));
});
// build: quiz answer field + dictation (preview)
// build: per-item answer review (preview)
// build: one answer box per required item (preview)
// build: grade against full surah pool (preview)
// build: no repeated surah+type question (preview)
// build: session-only questions, end review screen (preview)
// build: end-of-session review screen (preview)
// build: matcher restored, end review screen (preview)
// build: dictation button under each answer box (preview)
