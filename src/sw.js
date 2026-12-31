// Service worker: xem lại được các trang đã mở khi mất mạng.
// Trang luôn lấy từ mạng trước, nên nội dung mới lên là thấy ngay; bản lưu chỉ dùng khi không có mạng.
const SHELL = 'shell-__VERSION__';
const PAGES = 'pages';
const ASSETS = 'assets';
const OFFLINE = '/offline/';

const assetsIn = (text) => [...new Set(text.match(/\/_astro\/[\w.~-]+\.(?:css|js)|\/_astro\/lexend-latin-wght[\w.~-]+\.woff2/g) ?? [])];

// Lưu sẵn trang chủ và trang báo mất mạng, kèm CSS, JS và font của chúng.
async function precache() {
  const cache = await caches.open(SHELL);
  const load = async (url) => {
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`${url}: ${res.status}`);
    await cache.put(url, res.clone());
    return res;
  };
  const html = await Promise.all(['/', OFFLINE].map(async (u) => (await load(u)).text()));
  const files = assetsIn(html.join());
  const css = await Promise.all(files.map(async (u) => { const r = await load(u); return u.endsWith('.css') ? r.text() : ''; }));
  await Promise.all([...assetsIn(css.join()).filter((u) => !files.includes(u)), '/favicon.svg'].map(load));
}

async function save(name, request, response, max) {
  const cache = await caches.open(name);
  await cache.delete(request);
  await cache.put(request, response);
  const keys = await cache.keys();
  await Promise.all(keys.slice(0, Math.max(0, keys.length - max)).map((k) => cache.delete(k)));
}

self.addEventListener('install', (event) => event.waitUntil(precache().then(() => self.skipWaiting())));

self.addEventListener('activate', (event) =>
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((n) => ![SHELL, PAGES, ASSETS].includes(n)).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  ),
);

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((res) => {
          const isPage = res.ok && !res.redirected && res.headers.get('content-type')?.includes('text/html');
          if (isPage) event.waitUntil(save(PAGES, url.origin + url.pathname, res.clone(), 60));
          return res;
        })
        .catch(async () => (await caches.match(url.origin + url.pathname)) ?? (await caches.match(OFFLINE)) ?? Response.error()),
    );
  } else if (url.pathname.startsWith('/_astro/')) {
    // Tên file có hash nên nội dung không bao giờ đổi.
    event.respondWith(
      caches.match(request).then((hit) => hit ?? fetch(request).then((res) => {
        if (res.status === 200) event.waitUntil(save(ASSETS, request, res.clone(), 200));
        return res;
      })),
    );
  } else if (url.pathname === '/favicon.svg') {
    event.respondWith(fetch(request).catch(async () => (await caches.match(request)) ?? Response.error()));
  }
});
