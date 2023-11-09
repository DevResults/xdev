import { Repo } from "@automerge/automerge-repo"
import { RepoContext } from "@automerge/automerge-repo-react-hooks"
import { BroadcastChannelNetworkAdapter } from "@automerge/automerge-repo-network-broadcastchannel"
import { BrowserWebSocketClientAdapter } from "@automerge/automerge-repo-network-websocket"
import { IndexedDBStorageAdapter } from "@automerge/automerge-repo-storage-indexeddb"

import { App } from "./App"
import { DbProvider } from "./db"

export function ConnectionBoundary() {
  // quick and dirty way to default a sync server based on the current location
  // might need to get fancier at some point
  function getPeerUrl() {
    const { protocol, hostname, port } = window.location
    return `${protocol.replace("http", "ws")}//${hostname}${
      port ? ":3030" : ""
    }`
  }

  const socketAdapter = new BrowserWebSocketClientAdapter(getPeerUrl())
  // TODO: Create authProvider and store in non-serialized state?
  // TODO: Wrap socketAdapter with auth provider

  const repo = new Repo({
    network: [new BroadcastChannelNetworkAdapter(), socketAdapter],
    storage: new IndexedDBStorageAdapter(),
  })

  return (
    <RepoContext.Provider value={repo}>
      <DbProvider>
        <App />
      </DbProvider>
    </RepoContext.Provider>
  )
}
