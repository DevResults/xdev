import { Repo } from "@automerge/automerge-repo"
import { BroadcastChannelNetworkAdapter } from "@automerge/automerge-repo-network-broadcastchannel"
import { BrowserWebSocketClientAdapter } from "@automerge/automerge-repo-network-websocket"
import { RepoContext } from "@automerge/automerge-repo-react-hooks"
import { IndexedDBStorageAdapter } from "@automerge/automerge-repo-storage-indexeddb"
import React from "react"
import ReactDOM from "react-dom/client"
import { Provider } from "react-redux"

import { App } from "./App"
import { DbProvider } from "./db"
import { store } from "./store"

import "@ibm/plex/css/ibm-plex.css"
import "./index.css"

// quick and dirty way to default a sync server based on the current location
// might need to get fancier at some point
function getPeerUrl() {
  const { protocol, hostname, port } = window.location
  return `${protocol.replace("http", "ws")}//${hostname}${port ? ":3030" : ""}`
}

const repo = new Repo({
  network: [
    new BroadcastChannelNetworkAdapter(),
    new BrowserWebSocketClientAdapter(getPeerUrl()),
  ],
  storage: new IndexedDBStorageAdapter(),
})

ReactDOM.createRoot(document.querySelector("#root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <RepoContext.Provider value={repo}>
        <DbProvider>
          <App />
        </DbProvider>
      </RepoContext.Provider>
    </Provider>
  </React.StrictMode>
)
