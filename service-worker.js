/* service-worker.js */

const CACHE_NAME = 'amor-cache-v2';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './styles.css',
  './script.js',
  './jardim.html',
  './style1.css',
  './java.js',
  './manifest.json',
  './fotos/foto1.jpg',
  './fotos/foto2.jpg',
  './fotos/foto3.jpg',
  './fotos/foto4.jpg',
  './fotos/foto5.jpg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      // Usamos .addAll mas ignoramos falhas individuais para fotos que podem não existir ainda
      return Promise.allSettled(
        ASSETS_TO_CACHE.map(asset => {
          return cache.add(asset).catch(err => {
            console.warn(`Falha ao cachear recurso: ${asset}`, err);
          });
        })
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('Limpando cache antigo...', cache);
            return caches.delete(cache);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      // Retorna o cache ou faz o fetch da rede
      return response || fetch(event.request).catch(() => {
        // Se falhar e for imagem, pode dar fallback se necessário
      });
    })
  );
});
