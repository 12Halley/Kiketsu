// Nome do cache
const CACHE_NAME = 'app-cache-v1';

// Lista de arquivos para cache (adicione os arquivos necessários)
const FILES_TO_CACHE = [
    './index.html',
    './style.css',
    './service-worker.js',
    './Como funciona.html',
    './formulario.html',
    './formulario2.html',
    './O que você encontrará nesse mundo.html',
    './O que é este RPG.html',
    './Rank e Cards.html',
    './Tokyo Revengers símbolo.jpg',
    './tóquio revengers.jpg'
];

// Instalação do Service Worker e cache dos arquivos
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('[Service Worker] Cache aberto');
            return cache.addAll(FILES_TO_CACHE);
        })
    );
});

// Interceptar requisições e buscar no cache primeiro
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});

// Atualizar o Service Worker e limpar caches antigos
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        console.log('[Service Worker] Deletando cache antigo:', cache);
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
});

// Sincronização em segundo plano (opcional)
self.addEventListener('sync', (event) => {
    if (event.tag === 'sync-data') {
        event.waitUntil(
            fetch('/api/sync') // Substitua pelo endpoint correto do seu app
        );
    }
});

// Notificações push (opcional)
self.addEventListener('push', (event) => {
    const options = {
        body: 'Nova mensagem!',
        icon: './icon.png',
        badge: './badge.png'
    };
    event.waitUntil(
        self.registration.showNotification('Notificação do App', options)
    );
});