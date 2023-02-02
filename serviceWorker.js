const CACHE_NAME = "x-dev-cache-v1"
self.addEventListener("install", event => {
  console.log("Service worker installed")
  const urlsToCache = ["/", "/dones/weekly"]
  //Perform install steps
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      cache.addAll(urlsToCache) // it stores two resources
      console.log("Opened cache")
      return cache.addAll(urlsToCache)
    })
  )
  self.skipWaiting()
})
self.addEventListener("activate", event => {
  console.log("Serve worker activated")
})
self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      if (response) {
        return response
      }
      return fetch(event.request)
    })
  )
})
