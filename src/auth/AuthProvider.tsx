import { createContext, useState } from "react"
import { LocalFirstAuthProvider } from "@automerge/automerge-repo-auth-localfirst"
import { IndexedDBStorageAdapter } from "@automerge/automerge-repo-storage-indexeddb"
import * as Auth from "@localfirst/auth"
import { PeerId, Repo } from "@automerge/automerge-repo"
import { RepoContext } from "@automerge/automerge-repo-react-hooks"
import { BroadcastChannelNetworkAdapter } from "@automerge/automerge-repo-network-broadcastchannel"
import { BrowserWebSocketClientAdapter } from "@automerge/automerge-repo-network-websocket"

import { App } from "../App"
import { DbProvider } from "../db"

import { AuthContextPayload, AuthState } from "../types"

export const authContext = createContext<AuthContextPayload>(undefined)

export const AuthProvider = ({ userId, deviceId, children }: Props) => {
  const [authState, setAuthState] = useState<AuthState>(() => {
    // create user and device
    const user = Auth.createUser(userId)
    const device = Auth.createDevice(user.userId, deviceId)

    console.log("creating user", user.userId, device.deviceName)

    // Create authProvider
    const storage = new IndexedDBStorageAdapter()
    const authProvider = new LocalFirstAuthProvider({ user, device, storage })

    return {
      userId,
      userName: userId,
      deviceName: deviceId,
      user,
      device,
      authProvider,
    }
  })

  const [repo] = useState(() => {
    // quick and dirty way to default a sync server based on the current location
    // might need to get fancier at some point
    function getPeerUrl() {
      const { protocol, hostname, port } = window.location
      return `${protocol.replace("http", "ws")}//${hostname}${
        port ? ":3030" : ""
      }`
    }
    // Create and wrap network adapter for authenticated peer communication
    // do not auto-reconnect

    const socketAdapter = authState.authProvider!.wrap(
      new BrowserWebSocketClientAdapter(getPeerUrl(), false)
    )

    // Create new automerge-repo with broadcast channel and websocket adapters
    const repo = new Repo({
      peerId: authState.device?.deviceName as PeerId,
      // network: [new BroadcastChannelNetworkAdapter(), socketAdapter],
      network: [socketAdapter],
      storage: authState.authProvider?.storage,
    })
    console.log("creating new Repo", authState.device?.deviceName)
    return repo
  })

  if (authState.user === undefined) return null

  return (
    <authContext.Provider value={[authState, setAuthState]}>
      {/* {children} */}
      <RepoContext.Provider value={repo}>
        <DbProvider>
          <App />
        </DbProvider>
      </RepoContext.Provider>
    </authContext.Provider>
  )
}

type Props = {
  userId: string
  deviceId: string
  children: React.ReactNode
}
