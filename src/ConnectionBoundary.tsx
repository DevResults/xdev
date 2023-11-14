// This was all consolidated into AuthProvider.tsx

// import * as React from "react"
// import { PeerId, Repo } from "@automerge/automerge-repo"
// import { RepoContext } from "@automerge/automerge-repo-react-hooks"
// import { BroadcastChannelNetworkAdapter } from "@automerge/automerge-repo-network-broadcastchannel"
// import { BrowserWebSocketClientAdapter } from "@automerge/automerge-repo-network-websocket"

// import { App } from "./App"
// import { DbProvider } from "./db"
// import { useAuth } from "./hooks/useAuth"

// export function ConnectionBoundary() {
//   const { authState } = useAuth()
//   const [repo] = React.useState(() => {
//     // quick and dirty way to default a sync server based on the current location
//     // might need to get fancier at some point
//     function getPeerUrl() {
//       const { protocol, hostname, port } = window.location
//       return `${protocol.replace("http", "ws")}//${hostname}${
//         port ? ":3030" : ""
//       }`
//     }
//     const socketAdapter = new BrowserWebSocketClientAdapter(getPeerUrl())

//     // Create and wrap network adapter for authenticated peer communication
//     authState.authProvider?.wrap(socketAdapter)

//     // Create new automerge-repo with broadcast channel and websocket adapters
//     const repo = new Repo({
//       peerId: authState.device?.deviceName as PeerId,
//       network: [new BroadcastChannelNetworkAdapter(), socketAdapter],
//       storage: authState.authProvider?.storage,
//     })
//     console.log("creating new Repo", authState.device?.deviceName)
//     return repo
//   })

//   return (
//     <RepoContext.Provider value={repo}>
//       <DbProvider>
//         <App />
//       </DbProvider>
//     </RepoContext.Provider>
//   )
// }
