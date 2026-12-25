/* VST Group — app na tela inicial. Rede primeiro (sempre a versão nova); sem internet, abre a última guardada. */
const CACHE = 'vst-hub-v3';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (/^\/(dashboard|tv|checklist|propostas|treinamento)\//.test(u.pathname)) return;   // cada tela cuida do seu próprio cache
  e.respondWith(fetch(r).then(res => { if (res && res.ok) { const c = res.clone(); caches.open(CACHE).then(ca => ca.put(r, c)); } return res; }).catch(() => caches.match(r).then(m => m || caches.match('./'))));
});
