// Keeps the browser version playable without a connection. vite.config.ts fills in the name of this build and the list of its files.
const NAME = 'boko-ec5e89262a', FILES = ["./","a/Stage-ey6wIHii.js","a/album-worker-yaRBGP4z.js","a/body-BCPX5IY1.js","a/director-D4x7j0lq.js","a/face-worker-7XaTKcis.js","a/group-pi-R2dx3.js","a/index-3MC5icLf.js","a/index-DzhR6oKg.css","a/ja-CMH9hKsz.js","a/moves-Cty7bjuS.js","a/parser-CImXnlf8.js","a/studio-BHGLgrsI.js","a/studio-worker-Cvak8Skz.js","a/takes-CTgB6vbX.js","a/think-worker-OCKWbG_w.js","a/thinker-C9_Ub2HC.js","a/three.core-BNzcu4my.js","a/three.module-YtvW2CY4.js","a/traits-Dk4op4jR.js","icon-192.png","app.webmanifest"];
/** Renews the kept page only once every file it names is kept too, so the two always fit together. */
async function keep(r) {
  const c = await caches.open(NAME), page = await r.text(), need = [];
  for (const [, f] of page.matchAll(/="\.\/(a\/[^"]+)"/g)) if (!await c.match(f)) need.push(f);
  await c.addAll(need); await c.put('./', new Response(page, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
}
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('boko-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/count/')) return;
  // The page itself: the newest one when the connection answers within four seconds, else the kept one.
  if (e.request.mode === 'navigate') {
    const net = fetch(e.request), kept = () => caches.match('./');
    e.waitUntil(net.then(r => (r.ok ? keep(r.clone()) : null)).catch(() => { /* no connection: the kept page and its files stay as they are */ }));
    e.respondWith(Promise.race([net, new Promise(r => setTimeout(r, 4000))]).then(r => r || kept().then(k => k || net), () => kept().then(k => k || Response.error())));
    return;
  }
  // Everything else carries its version in its name, so the kept copy is always right.
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(NAME).then(c => c.put(e.request, k)); } return r; })));
});
