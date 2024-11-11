import { Repo } from "@automerge/automerge-repo"
import { BrowserWebSocketClientAdapter } from "@automerge/automerge-repo-network-websocket"
import { IndexedDBStorageAdapter } from "@automerge/automerge-repo-storage-indexeddb"
import { eventPromise } from "@herbcaudill/eventemitter42"
import type { DeviceWithSecrets, UserWithSecrets } from "@localfirst/auth"
import { AuthProvider } from "@localfirst/auth-provider-automerge-repo"
import { url, wsUrl } from "./getSyncServer"

/**
 * Creates an auth provider, uses it to create an authenticated websocket adapter, and uses that to
 * instantiate a repo. The auth provider and the repo share a storage adapter.
 *
 * Returns when the auth provider has loaded persisted state, and the repo has a working network
 * connection.
 */
export const initializeAuthRepo = async ({ user, device }: Params) => {
  // We'll use the same storage adapter for the auth provider and the repo
  const storage = new IndexedDBStorageAdapter()

  const config: AuthProviderConfig = { device, storage, server: url }
  if (user) config.user = user

  const auth = new AuthProvider(config)
  auth.on("remoteError", error => {
    throw new Error(error.message)
  })
  auth.on("localError", error => {
    throw new Error(error.message)
  })

  const adapter = new BrowserWebSocketClientAdapter(wsUrl)
  const authAdapter = auth.wrap(adapter)

  // Create new repo with websocket adapter
  const repo = new Repo({
    network: [authAdapter],
    storage,
  })

  await Promise.all([
    eventPromise(auth, "ready"), // auth provider has loaded any persisted state
    eventPromise(repo.networkSubsystem, "ready"), // repo has a working network connection
  ])

  return { auth, repo }
}

type Params = {
  user?: UserWithSecrets | undefined
  device: DeviceWithSecrets
}

type AuthProviderConfig = ConstructorParameters<typeof AuthProvider>[0]
