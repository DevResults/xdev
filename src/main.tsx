import "@ibm/plex/css/ibm-plex.css"
import React from "react"
import ReactDOM from "react-dom/client"
import { Provider as StoreProvider } from "react-redux"
import { AuthProvider } from "./auth/AuthProvider"
import "./index.css"
import { store } from "./store"

ReactDOM.createRoot(document.querySelector("#root")!).render(
  <React.StrictMode>
    <StoreProvider store={store}>
      <AuthProvider />
    </StoreProvider>
  </React.StrictMode>
)
