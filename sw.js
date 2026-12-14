// Fruit Bounce Merge is now J-FRUITS: https://smvueno.github.io/j-fruits/
// This worker replaces the old offline helper. It clears the old game's caches,
// removes itself, and sends open windows to the new game.
const NEW_GAME = 'https://smvueno.github.io/j-fruits/play/';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await self.clients.claim();
    const names = await caches.keys();
    await Promise.all(names.filter((n) => n.startsWith('fruit-bounce-')).map((n) => caches.delete(n)));
    const windows = await self.clients.matchAll({ type: 'window' });
    await self.registration.unregister();
    windows.forEach((w) => w.navigate(NEW_GAME).catch(() => {}));
  })());
});
