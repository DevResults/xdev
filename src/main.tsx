import "@ibm/plex/css/ibm-plex.css"
import React from "react"
import ReactDOM from "react-dom/client"
import { Provider as StoreProvider } from "react-redux"
import { LocalFirstAuthProvider } from "./auth/LocalFirstAuthProvider"
import "./index.css"
import { store } from "./store"
import { App } from "./App"
import { DbProvider } from "./db"

ReactDOM.createRoot(document.querySelector("#root")!).render(
  <React.StrictMode>
    <StoreProvider store={store}>
      <LocalFirstAuthProvider>
        <DbProvider>
          <App />
        </DbProvider>
      </LocalFirstAuthProvider>
    </StoreProvider>
  </React.StrictMode>
)
