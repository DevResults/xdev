import { BrowserWebSocketClientAdapter } from "@automerge/automerge-repo-network-websocket"
import { IndexedDBStorageAdapter } from "@automerge/automerge-repo-storage-indexeddb"
import { eventPromise } from "@herbcaudill/eventemitter42"
import { eventPromise_eventemitter3 } from "lib/eventPromise"
import { url } from "./getSyncServer"

export async function createRepoWithAuth(user: UserWithSecrets, device: DeviceWithSecrets) {
  const storage = new IndexedDBStorageAdapter()
  const auth = new AuthProvider({ user, device, storage })

  const adapter = new BrowserWebSocketClientAdapter(url)
  const authAdapter = auth.wrap(adapter)

  // Create new automerge-repo with websocket adapter
  const repo = new Repo({
    peerId: device.deviceId as PeerId,
    network: [authAdapter],
    storage,
  })

  await Promise.all([
    eventPromise_eventemitter3(authAdapter, "ready"),
    eventPromise_eventemitter3(repo.networkSubsystem, "ready"),
    eventPromise(auth, "ready"),
  ])

  return { auth, repo }
}
