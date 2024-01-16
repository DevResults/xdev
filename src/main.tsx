import "@ibm/plex/css/ibm-plex.css"
import ReactDOM from "react-dom/client"
import { Router } from "./Router"
import { AuthContextProvider } from "./components/AuthContextProvider"
import { DbProvider } from "./db"
import "./index.css"

ReactDOM.createRoot(document.querySelector("#root")!).render(
  <AuthContextProvider>
    <DbProvider>
      <Router />
    </DbProvider>
  </AuthContextProvider>
)
