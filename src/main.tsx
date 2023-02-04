import { Provider } from "react-redux"
import { Repo } from "automerge-repo"
import { BroadcastChannelNetworkAdapter } from "automerge-repo-network-broadcastchannel"
import { BrowserWebSocketClientAdapter } from "automerge-repo-network-websocket"
import { RepoContext } from "automerge-repo-react-hooks"
import { LocalForageStorageAdapter } from "automerge-repo-storage-localforage"
import React from "react"
import ReactDOM from "react-dom/client"

import { store } from "./store"
import { App } from "./components/App.js"

import "./index.css"
import { getRootDocumentId, ROOT_DOC_ID_KEY } from "./util/getRootDocumentId.js"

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
  storage: new LocalForageStorageAdapter(),
})

const rootId = getRootDocumentId(repo)

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <Provider store={store}>
    <RepoContext.Provider value={repo}>
      <React.StrictMode>
        <App />
      </React.StrictMode>
    </RepoContext.Provider>
  </Provider>
)
