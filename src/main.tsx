import React from "react"
import ReactDOM from "react-dom/client"
import { Provider as StoreProvider } from "react-redux"

import { store } from "./store"

import "@ibm/plex/css/ibm-plex.css"
import { AuthProvider } from "./auth/AuthProvider"
import "./index.css"

ReactDOM.createRoot(document.querySelector("#root")!).render(
  <React.StrictMode>
    <StoreProvider store={store}>
      <AuthProvider />
    </StoreProvider>
  </React.StrictMode>
)
