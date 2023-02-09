import { Repo } from "automerge-repo"
import { BroadcastChannelNetworkAdapter } from "automerge-repo-network-broadcastchannel"
import { BrowserWebSocketClientAdapter } from "automerge-repo-network-websocket"
import { RepoContext } from "automerge-repo-react-hooks"
import { LocalForageStorageAdapter } from "automerge-repo-storage-localforage"
import React from "react"
import ReactDOM from "react-dom/client"
import { Provider } from "react-redux"

import { App } from "./App"
import { store } from "./store"
import { getRootDocumentId } from "./util"

import "./index.css"
import { SharedStateProvider } from "./hooks"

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

const _rootId = getRootDocumentId(repo)

ReactDOM.createRoot(document.querySelector("#root")!).render(
  <Provider store={store}>
    <RepoContext.Provider value={repo}>
      <SharedStateProvider>
        <React.StrictMode>
          <App />
        </React.StrictMode>
      </SharedStateProvider>
    </RepoContext.Provider>
  </Provider>
)
