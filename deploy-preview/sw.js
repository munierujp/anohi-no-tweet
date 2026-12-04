// Retire the old preview worker and reload tabs that it was controlling.
addEventListener('install', (event) => {
  event.waitUntil(globalThis.skipWaiting())
})

addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const clients = await globalThis.clients.matchAll({ type: 'window' })
    await globalThis.registration.unregister()
    await Promise.allSettled(clients.map((client) => client.navigate(client.url)))
  })())
})
