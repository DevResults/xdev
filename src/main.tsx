import { Repo } from "automerge-repo"
import { BroadcastChannelNetworkAdapter } from "automerge-repo-network-broadcastchannel"
import { BrowserWebSocketClientAdapter } from "automerge-repo-network-websocket"
import { RepoContext } from "automerge-repo-react-hooks"
import { LocalForageStorageAdapter } from "automerge-repo-storage-localforage"
import React from "react"
import ReactDOM from "react-dom/client"

import { App } from "./App.js"

import "./index.css"
import { getRootDocumentId, ROOT_DOC_ID_KEY } from "./util/getRootDocumentId.js"

const repo = new Repo({
  network: [
    new BroadcastChannelNetworkAdapter(),
    new BrowserWebSocketClientAdapter("ws://localhost:3030"),
  ],
  storage: new LocalForageStorageAdapter(),
})

const rootId = getRootDocumentId(repo)
// store rootDocId to restore session if we come back without the ID
window.localStorage.setItem(ROOT_DOC_ID_KEY, rootId)
window.location.hash = `id=${rootId}`

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <RepoContext.Provider value={repo}>
    <React.StrictMode>
      <App rootId={rootId} />
    </React.StrictMode>
  </RepoContext.Provider>
)
