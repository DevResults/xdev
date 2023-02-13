/* eslint-disable @typescript-eslint/no-floating-promises */
/* eslint-disable no-await-in-loop */

import { clientsClaim } from "workbox-core"
import {
  cleanupOutdatedCaches,
  createHandlerBoundToURL,
  precacheAndRoute,
} from "workbox-precaching"
import { NavigationRoute, registerRoute } from "workbox-routing"
import { CacheFirst } from "workbox-strategies"
import { USERS } from "./users"

declare let self: ServiceWorkerGlobalScope

// self.__WB_MANIFEST is default injection point
precacheAndRoute(self.__WB_MANIFEST)

// clean old assets
cleanupOutdatedCaches()

// to allow work offline
registerRoute(new NavigationRoute(createHandlerBoundToURL("index.html")))

self.skipWaiting()
clientsClaim()

// cache avatars from devresults.com

const cacheName = "avatar-cache"
const avatarUrls = USERS.map(user => user.avatarUrl)

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(cacheName).then(async cache => {
      for (const url of avatarUrls) {
        const response = await fetch(url, { mode: "no-cors" })
        await cache.put(url, response)
      }
    })
  )
})

registerRoute(/^https:\/\/www\.devresults\.com/, new CacheFirst({ cacheName }))
