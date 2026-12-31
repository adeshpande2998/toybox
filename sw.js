/* Offline cache for the Toy Box Game.
   HOW IT WORKS: the first time the app is opened on wifi, everything below is stored on the tablet.
   After that the app opens and runs with no internet. When a tablet is on wifi again and the app is
   opened, it quietly fetches the newest version.
   WHEN YOU CHANGE ANYTHING (app, translations, audio): bump CACHE here AND APP_VERSION in index.html,
   re-upload the folder, then open the app once on wifi on every tablet. */
const CACHE = 'toybox-2026-12-31.4';
const LANGS = ['en', 'mr', 'hi'];
const CARDS = ['2_5', '2_6', '3_2', '3_5', '6_1', '6_5', '9_2', '11_1'];   // the 16 rated suggestions
const HELP = ['help_digit_1', 'help_hf_1', 'help_hf_2', 'help_hf_3', 'help_main_1', 'help_main_2', 'help_main_3', 'help_extra_1', 'help_extra_2', 'help_extra_3'];
const AUDIO = LANGS.flatMap(l => ['pr_shoes', 'pr_happy', ...HELP, ...CARDS.flatMap(c => [`c${c}_hp`, `c${c}_lp`])].map(n => `prompts/${l}/${n}.mp3`));
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all([...CORE, ...AUDIO].map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => { /* audio not recorded yet: skip */ })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (new URL(req.url).searchParams.has('fresh')) return;   // the update check must always reach the server
  if (req.mode === 'navigate') {
    // pages: try the network briefly (to pick up updates on wifi), otherwise use the stored copy
    e.respondWith(
      Promise.race([
        fetch(req.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put('index.html', copy)); } return r; }),
        new Promise((_, rej) => setTimeout(rej, 2500)),
      ]).catch(() => caches.match('index.html').then(r => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  })));
});
