/*
 * MentaDers hizmet işçisi — uygulama bir kez açıldıktan sonra internetsiz de açılır.
 * - Sayfa (index.html): önce ağ, olmazsa önbellek → yeni sürüm her zaman önce gelir.
 * - Adında özet olan derleme dosyaları (/assets/*-XXXX.js|css|woff2): önce önbellek (içerikleri değişmez).
 * - Görsel ve ses dosyaları: önbellekten ver, arkada tazele.
 * - Başka sitelere (hesap sunucusu vb.) ve /api/ isteklerine dokunmaz.
 */
const SURUM = 'mentaders-v1'
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((adlar) => Promise.all(adlar.filter((a) => a !== SURUM).map((a) => caches.delete(a))))
    // 2026-12-29: yanlış şişe resmi (şampanya) kayıtlı kalmasın
    .then(() => caches.open(SURUM)).then((c) => c.delete('/assets/objects/bottle.png')).then(() => self.clients.claim()))
})
const kaydet = async (istek, yanit) => {
  if (yanit && yanit.ok && yanit.status === 200) (await caches.open(SURUM)).put(istek, yanit.clone())
  return yanit
}
self.addEventListener('fetch', (e) => {
  const istek = e.request
  const url = new URL(istek.url)
  if (istek.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/api/') || istek.headers.has('range')) return
  if (istek.mode === 'navigate') {
    e.respondWith(fetch(istek).then((y) => kaydet(istek, y)).catch(async () => (await caches.match(istek)) || (await caches.match('./')) || Response.error()))
    return
  }
  const ozetli = /\/assets\/[^/]+-[A-Za-z0-9_-]{8}\.(js|mjs|css|woff2?|ttf)$/.test(url.pathname)
  const liste = url.pathname.endsWith('.json')
  if (liste) {
    e.respondWith(fetch(istek).then((y) => kaydet(istek, y)).catch(async () => (await caches.match(istek)) || Response.error()))
    return
  }
  e.respondWith(
    caches.match(istek).then((onbellek) => {
      const ag = fetch(istek).then((y) => kaydet(istek, y))
      if (onbellek) {
        if (!ozetli) e.waitUntil(ag.catch(() => {}))
        return onbellek
      }
      return ag
    }),
  )
})
