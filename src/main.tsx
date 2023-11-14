import React from "react"
import ReactDOM from "react-dom/client"
import { Provider, useSelector } from "react-redux"

import { selectDeviceId, selectUserId, store } from "./store"
import { Welcome } from "./pages/Welcome"
// import { ConnectionBoundary } from "./ConnectionBoundary"

import "@ibm/plex/css/ibm-plex.css"
import "./index.css"
import { AuthProvider } from "./auth/AuthProvider"

ReactDOM.createRoot(document.querySelector("#root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <AuthProvider deviceId="laptop" userId="brent">
        {/* <ConnectionBoundary /> */}
      </AuthProvider>
    </Provider>
  </React.StrictMode>
)

// Temporarily removed to simplify debugging but we'll eventually want to have the user set a user/device name to get started
// // A container component that gives us access to the LocalState so we can
// // determine whether we already have a user context available
// function StoreBoundary() {
//   const userId = useSelector(selectUserId)
//   const deviceId = useSelector(selectDeviceId)
//   if (userId === undefined || deviceId === undefined) return <Welcome />

//   return (
//     <AuthProvider deviceId={deviceId} userId={userId}>
//       <ConnectionBoundary />
//     </AuthProvider>
//   )
// }
