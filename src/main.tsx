import "@ibm/plex/css/ibm-plex.css"
import ReactDOM from "react-dom/client"
import { Provider as StoreProvider } from "react-redux"
import { App } from "./App"
import { LocalFirstAuthProvider } from "./components/LocalFirstAuthProvider"
import { DbProvider } from "./db"
import "./index.css"
import { store } from "./store/store"

ReactDOM.createRoot(document.querySelector("#root")!).render(
  <StoreProvider store={store}>
    <LocalFirstAuthProvider>
      <DbProvider>
        <App />
      </DbProvider>
    </LocalFirstAuthProvider>
  </StoreProvider>
)
