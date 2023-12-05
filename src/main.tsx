import "@ibm/plex/css/ibm-plex.css"
import ReactDOM from "react-dom/client"
import { Provider as StoreProvider } from "react-redux"
import { App } from "./App"
import { LocalFirstAuthProvider } from "./auth/LocalFirstAuthProvider"
import { DbProvider } from "./db"
import "./index.css"
import { store } from "./store"

ReactDOM.createRoot(document.querySelector("#root")!).render(
  <StoreProvider store={store}>
    <LocalFirstAuthProvider>
      <DbProvider>
        <App />
      </DbProvider>
    </LocalFirstAuthProvider>
  </StoreProvider>
)

// <React.StrictMode>
// </React.StrictMode>
