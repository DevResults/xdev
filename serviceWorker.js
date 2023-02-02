self.addEventListener("install", event => {
  console.log("Service worker installed")
})
self.addEventListener("activate", event => {
  console.log("Serve worker activated")
})
