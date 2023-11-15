import { DocumentId, PeerId, Repo } from "@automerge/automerge-repo"
import { LocalFirstAuthProvider } from "@automerge/automerge-repo-auth-localfirst"
import { BrowserWebSocketClientAdapter } from "@automerge/automerge-repo-network-websocket"
import { RepoContext } from "@automerge/automerge-repo-react-hooks"
import { IndexedDBStorageAdapter } from "@automerge/automerge-repo-storage-indexeddb"
import * as Auth from "@localfirst/auth"
import { createContext, useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { App } from "../App"
import { DbProvider } from "../db"
import { actions, selectDevice, selectTeamId, selectUser } from "../store"
import { AuthState } from "../types"
import { FirstUseSetup } from "./FirstUseSetup"
import { RequestUserName } from "./RequestUserName"
import { getDeviceNameFromUA } from "./getDeviceNameFromUA"

const { setDevice, setUser, setTeamId } = actions

const storage = new IndexedDBStorageAdapter()

export const authContext = createContext<AuthState | null>(null)

export const AuthProvider = ({ children }: Props) => {
  const [userName, setUserName] = useState<string>()

  const dispatch = useDispatch()
  const device = useSelector(selectDevice)
  const user = useSelector(selectUser)
  const teamId = useSelector(selectTeamId)

  // next: store rootDocumentId in the redux store
  const rootDocumentId = useSelector(selectRootDocumentId)

  const [team, setTeam] = useState<Auth.Team>()
  const [auth, setAuth] = useState<LocalFirstAuthProvider>()
  const [repo, setRepo] = useState<Repo>()
  // const [rootDocumentId, setRootDocumentId] = useState<DocumentId>()

  const [serverReady, setServerReady] = useState(false)

  useEffect(() => {
    if (team === undefined) return
    const ensureServerIsOnTeam = async () => {
      // if the server is not already on the team, add it
      const serverOnTeam = team
        .servers() //
        .find(server => server.host === getSyncServerDomain())
      if (serverOnTeam === undefined) {
        console.log("adding server to team")
        await addServerToTeam(team)
        setServerReady(true)
        console.log("done adding server to team")

        // what shouldn't we do while awaiting this?

        // TODO: make sure that we're not getting into a race condition here between the server
        // having the team and the client starting to try to connect to it
      } else {
        console.log("server already on team")
      }
    }

    ensureServerIsOnTeam()
  }, [team])

  console.log("AuthProvider: %o", {
    userName: !!userName,
    device: !!device,
    user: !!user,
    teamId: !!teamId,
    team: !!team,
    auth: !!auth,
    repo: !!repo,
  })

  if (userName === undefined)
    return (
      <RequestUserName onSubmit={(userName: string) => setUserName(userName)} />
    )

  if (device === undefined) {
    const deviceName = getDeviceNameFromUA()
    const device = Auth.createDevice(userName, deviceName)
    dispatch(setDevice(device))
    return <p>Creating device...</p>
  }

  if (user === undefined || teamId === undefined) {
    return (
      <FirstUseSetup
        userName={userName}
        onSetup={(user: Auth.UserWithSecrets, _team: Auth.Team) => {
          dispatch(setUser(user))

          console.log({ user, _team })
          dispatch(setTeamId(_team.id))
          const auth = new LocalFirstAuthProvider({ user, device, storage })
          auth.addTeam(_team)
          setAuth(auth)
          setTeam(_team)
        }}
      />
    )
  }

  if (auth === undefined) {
    const auth = new LocalFirstAuthProvider({ user, device, storage })
    setAuth(auth)
    return <p>Creating auth provider...</p>
  }

  if (team === undefined) {
    return <p>Creating team...</p>
  }

  if (repo === undefined) {
    // Create and wrap network adapter for authenticated peer communication
    const shouldAutoReconnect = false
    const socketAdapter = auth.wrap(
      new BrowserWebSocketClientAdapter(
        getSyncServerWebsocketUrl(),
        shouldAutoReconnect
      )
    )

    if (serverReady) {
      // Create new automerge-repo with broadcast channel and websocket adapters
      setRepo(
        new Repo({
          peerId: device.deviceName as PeerId,
          // network: [new BroadcastChannelNetworkAdapter(), socketAdapter],
          network: [socketAdapter],
          storage: storage,
        })
      )
      return <p>Creating repo...</p>
    } else {
      return <p>Waiting for server...</p>
    }
  }

  if (rootDocumentId === undefined) {
    const rootDocumentId = getRootDocumentId(team, repo)
    setRootDocumentId(rootDocumentId)
    return <p>Creating rootDocumentId...</p>
  }

  return (
    <authContext.Provider value={{ device, user, team, auth }}>
      <RepoContext.Provider value={repo}>
        <DbProvider rootDocumentId={rootDocumentId}>
          <App />
        </DbProvider>
      </RepoContext.Provider>
    </authContext.Provider>
  )
}

const getSyncServerWebsocketUrl = () => {
  const protocol = window.location.protocol.replace("http", "ws")
  return `${protocol}//${getSyncServerDomain()}${getSyncServerPort()}`
}

const getSyncServerUrl = () => {
  const protocol = window.location.protocol
  return `${protocol}//${getSyncServerDomain()}${getSyncServerPort()}`
}

const getSyncServerDomain = () => {
  if (process.env.NODE_ENV === "production") {
    // TODO: get this from an env variable or something
    return "sync.xdev.devresults.com"
  } else {
    return window.location.hostname
  }
}

const getSyncServerPort = () => {
  if (process.env.NODE_ENV === "production") {
    // TODO: get this from an env variable or something
    return ""
  } else {
    return window.location.port ? ":3030" : ""
  }
}

const getRootDocumentId = (team: Auth.Team, repo: Repo): DocumentId => {
  // If this team already existed, it will have a rootDocumentId recorded on it.
  // If not, getRootDocumentId will return undefined and we'll create a new one.
  const existingRootDocumentId = getRootDocumentIdFromTeam(team)
  if (existingRootDocumentId !== undefined) {
    return existingRootDocumentId
  } else {
    const handle = repo.create()
    const newRootDocumentId = handle.documentId

    setRootDocumentId(team, newRootDocumentId)
    return newRootDocumentId
  }
}

const getRootDocumentIdFromTeam = (team: Auth.Team): DocumentId | undefined => {
  // find the last message of type ROOT_DOCUMENT_ID
  return team
    .messages<TeamMessage>()
    .filter(message => message.type === "ROOT_DOCUMENT_ID")
    .pop()?.payload
}

const setRootDocumentId = (team: Auth.Team, id: DocumentId) => {
  team.addMessage({ type: "ROOT_DOCUMENT_ID", payload: id })
}

const addServerToTeam = async (team: Auth.Team) => {
  const url = getSyncServerUrl()
  // get the server's public keys
  const response = await fetch(`${url}/keys`)
  const keys = await response.json()

  // add the server's public keys to the team
  team.addServer({ host: getSyncServerDomain(), keys })

  // register the team with the server
  await fetch(`${url}/teams`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      serializedGraph: team.save(),
      teamKeyring: team.teamKeyring(),
    }),
  })
}

type Props = {
  userName?: string
  deviceName?: string
  children?: React.ReactNode
}

type TeamMessage = {
  type: "ROOT_DOCUMENT_ID"
  payload: DocumentId
} // | { type: "OTHER_TYPE"; payload: {...}}
