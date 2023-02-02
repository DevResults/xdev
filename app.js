window.addEventListener("DOMContentLoaded", async () => {
  checkRegistration()
})

const checkRegistration = async () => {
  if ("serviceWorker" in navigator) {
    const registration = await navigator.serviceWorker.getRegistration()
    if (registration) {
      showResult("Service worker was registered on page load")
    } else {
      showResult("No service worker is currently registered. Starting a registration")
      register()
    }
  } else {
    showResult("Service workers API not available")
  }
}

const register = async () => {
  if ("serviceWorker" in navigator) {
    try {
      // Change the service worker URL to see what happens when the SW doesn't exist
      await navigator.serviceWorker.register("/serviceWorker.js")
      showResult("Service worker registered")
    } catch (error) {
      showResult("Error while registering: " + error.message)
    }
  } else {
    showResult("Service workers API not available")
  }
}

const showResult = text => {
  console.log(text)
}
