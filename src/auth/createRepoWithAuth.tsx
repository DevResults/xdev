import { type PeerId, Repo } from "@automerge/automerge-repo"
import { AuthProvider } from "@localfirst/auth-provider-automerge-repo"
import { BrowserWebSocketClientAdapter } from "@automerge/automerge-repo-network-websocket"
import { IndexedDBStorageAdapter } from "@automerge/automerge-repo-storage-indexeddb"
import type * as Auth from "@localfirst/auth"
import { eventPromise } from "./eventPromise"
import { getSyncServerWebsocketUrl } from "./getSyncServer"

export async function createRepoWithAuth(
  user: Auth.UserWithSecrets,
  device: Auth.DeviceWithSecrets
) {
  const storage = new IndexedDBStorageAdapter()
  const auth = new AuthProvider({ user, device, storage })

  const url = getSyncServerWebsocketUrl()
  // const reconnect = false
  const adapter = new BrowserWebSocketClientAdapter(url) //, reconnect)
  const authAdapter = auth.wrap(adapter)

  // Create new automerge-repo with broadcast channel and websocket adapters
  const repo = new Repo({
    peerId: device.deviceId as PeerId,
    // network: [new BroadcastChannelNetworkAdapter(), socketAdapter],
    network: [authAdapter],
    storage: storage,
  })

  await Promise.all([
    eventPromise(authAdapter, "ready"),
    eventPromise(auth, "ready"),
    eventPromise(repo.networkSubsystem, "ready"),
  ])

  return { auth, repo }
}
