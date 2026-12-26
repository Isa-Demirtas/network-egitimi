/* Dosyalar değiştiğinde SURUM artırılır, eski kopyalar silinir. */
const SURUM = 'ne-2';
const DOSYALAR = [
  './',
  'manifest.webmanifest',
  'icerik.js',
  'sozluk.js',
  'cekirdek.js',
  'cizim.js',
  'hesap.js',
  'lab.js',
  'kur.js',
  'uygulama.js',
  'ikon/ikon-192.png',
  ...['dunya', 'fiber', 'gri', 'kabin', 'kapak', 'karsilama', 'mavi', 'panel', 'priz', 'router', 'sari', 'switch', 'veri'].map((a) => `foto/${a}.jpg`),
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(SURUM)
      .then((c) => c.addAll(DOSYALAR.map((d) => new Request(d, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((k) => Promise.all(k.filter((x) => x.startsWith('ne-') && x !== SURUM).map((x) => caches.delete(x))))
      .then(() => self.clients.claim()),
  );
});

/* Fotoğraflar kayıtlı kopyadan, geri kalanı önce ağdan; ağ yoksa kayıtlı kopyadan gelir. */
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const anahtar = e.request.mode === 'navigate' ? './' : e.request;
  const kayitli = () => caches.open(SURUM).then((c) => c.match(anahtar, { ignoreSearch: true }));
  const agdan = () => fetch(e.request, { cache: 'no-cache' });
  if (/\.(jpg|png)$/.test(u.pathname)) e.respondWith(kayitli().then((r) => r || agdan()));
  else e.respondWith(agdan().catch(() => kayitli().then((r) => r || Response.error())));
});
