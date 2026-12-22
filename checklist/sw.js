/* Checklist VST — app na tela inicial.
   Rede primeiro (sempre pega a versão nova do checklist); sem internet, abre a última versão guardada.
   Apps Script, BrasilAPI e ViaCEP (outros domínios) nunca passam por aqui. */
const CACHE = 'vst-checklist-v3';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if(r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if(res && res.ok){ const c = res.clone(); caches.open(CACHE).then(ca => ca.put(r, c)); } return res; }).catch(() => caches.match(r).then(m => m || caches.match('./'))));
});
