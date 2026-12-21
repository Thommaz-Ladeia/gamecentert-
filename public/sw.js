// Guarda as páginas e tudo que elas usam, para o app abrir sem internet.
// A versão vem da URL de registro e muda a cada build.
const VERSION = new URL(self.location.href).searchParams.get('v') || 'dev';
const CACHE = `gamecenter-${VERSION}`;

const PAGES = ['/', '/jogos/imagem-e-acao', '/jogos/espiao', '/jogos/vitima-detetive-ladrao', '/jogos/quem-sou-eu', '/jogos/batata-quente'];
const FILES = [
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon.png',
];

async function store(cache, url) {
  const response = await fetch(url, { cache: 'reload' });
  if (!response.ok) throw new Error(`${response.status} em ${url}`);
  await cache.put(url, response.clone());
  return response;
}

async function precache() {
  const cache = await caches.open(CACHE);
  const assets = new Set();

  await Promise.all(
    PAGES.map(async (page) => {
      const html = await (await store(cache, page)).text();
      for (const [path] of html.matchAll(/static\/[\w\-./%[\]()~@]+\.(?:js|css|woff2)/g)) {
        assets.add(`/_next/${path}`);
      }
    }),
  );

  await Promise.all(
    [...assets, ...FILES].map(async (url) => {
      const response = await store(cache, url);
      if (!url.endsWith('.css')) return;
      const css = await response.text();
      const fonts = [...css.matchAll(/url\(["']?([^"')]+\.woff2)/g)].map(
        ([, path]) => new URL(path, new URL(url, self.location.origin)).pathname,
      );
      await Promise.all(fonts.map((font) => store(cache, font)));
    }),
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith('gamecenter-') && key !== CACHE)
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const page = await cache.match(url.pathname);
        if (page) return page;
        try {
          return await fetch(request);
        } catch {
          return (await cache.match('/')) || Response.error();
        }
      })(),
    );
    return;
  }

  // Dados de navegação do Next (?_rsc=) seguem para a rede; sem ela, o Next recarrega a página acima.
  if (url.pathname.startsWith('/_next/static/') || FILES.includes(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        return (await cache.match(url.pathname)) || fetch(request);
      })(),
    );
  }
});
