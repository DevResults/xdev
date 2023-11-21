import { DocumentId, PeerId, Repo } from "@automerge/automerge-repo"
import { LocalFirstAuthProvider } from "@automerge/automerge-repo-auth-localfirst"
import { BrowserWebSocketClientAdapter } from "@automerge/automerge-repo-network-websocket"
import { IndexedDBStorageAdapter } from "@automerge/automerge-repo-storage-indexeddb"
import * as Auth from "@localfirst/auth"
import { createContext, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import {
  actions,
  selectDevice,
  selectTeamId,
  selectUser,
  selectUserName,
} from "../store"
import { AuthState, SharedState } from "../types"
import { FirstUseSetup } from "./FirstUseSetup"
import { FirstUseWrapper } from "./FirstUseWrapper"
import { RequestUserName } from "./RequestUserName"
import { useRootDocumentId } from "../hooks/useRootDocumentId"
import { App } from "../App"
import { RepoContext } from "@automerge/automerge-repo-react-hooks"
import { DbProvider } from "../db"

const { setDevice, setUser, setTeamId, setUserName, setRootDocumentId } =
  actions

const storage = new IndexedDBStorageAdapter()

export const authContext = createContext<AuthState | null>(null)

export const AuthProvider = ({ children }: Props) => {
  const dispatch = useDispatch()
  const device = useSelector(selectDevice)
  const userName = useSelector(selectUserName)
  const user = useSelector(selectUser)
  const teamId = useSelector(selectTeamId)
  const rootDocumentId = useRootDocumentId()

  const [team, setTeam] = useState<Auth.Team>()
  const [auth, setAuth] = useState<LocalFirstAuthProvider>()
  const [repo, setRepo] = useState<Repo>()
  const [serverReady, setServerReady] = useState(false)

  if (userName === undefined) {
    const onSubmit = (userName: string) => {
      dispatch(setUserName(userName))
      console.log("setUserName", userName)
    }
    return (
      <FirstUseWrapper>
        <RequestUserName onSubmit={onSubmit} />
      </FirstUseWrapper>
    )
  }

  if (user === undefined || teamId === undefined) {
    return (
      <FirstUseWrapper>
        <FirstUseSetup
          userName={userName}
          onSetup={async (newDevice, newUser, newTeam) => {
            dispatch(setUser(newUser))
            dispatch(setDevice(newDevice))
            dispatch(setTeamId(newTeam.id))

            console.log(newTeam.members(newUser.userId))
            setTeam(newTeam)
            console.log("got team and user, creating auth %o", { newUser })
            const auth = new LocalFirstAuthProvider({
              user: newUser,
              device: newDevice,
              storage,
            })
            setAuth(auth)

            const shouldReconnect = true
            const url = getSyncServerWebsocketUrl()
            const adapter = new BrowserWebSocketClientAdapter(
              url,
              shouldReconnect
            )
            const authenticatedAdapter = auth.wrap(adapter)

            // Create new automerge-repo with broadcast channel and websocket adapters
            setRepo(
              new Repo({
                peerId: newDevice.deviceId as PeerId,
                // network: [new BroadcastChannelNetworkAdapter(), socketAdapter],
                network: [authenticatedAdapter],
                storage: storage,
              })
            )
            console.log("created repo")

            await eventPromise(authenticatedAdapter, "ready")

            console.log("adding server to team")
            await addServerToTeam(newTeam)
            console.log("done adding server to team")

            console.log("adding auth to team")
            auth.addTeam(newTeam)
            setTeam(newTeam)
            console.log("done adding auth to team")
          }}
        />
      </FirstUseWrapper>
    )
  }

  if (rootDocumentId === undefined && repo && team) {
    // create an empty document
    const handle = repo.create<SharedState>()

    // set its initial state
    handle.change(s => (s.dones = []))

    // get the document id
    const id = handle.documentId

    storeRootDocumentIdOnTeam(team, id)
    dispatch(setRootDocumentId(id))
  }

  if (rootDocumentId && repo && team && auth && device) {
    //This will work for now if we define the user as an existing user on USERS
    //If not this will be a blank page.
    //TODO: Add users list to the redux store and add new users to the USERS list
    return (
      <authContext.Provider value={{ device, user, team, auth }}>
        <RepoContext.Provider value={repo}>
          <DbProvider rootDocumentId={rootDocumentId!}>
            <App />
          </DbProvider>
        </RepoContext.Provider>
      </authContext.Provider>
    )
  } else {
    //This will possibly be some error page we would like to show in the future
    return "Something is not quite right!"
  }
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
  const existingRootDocumentId = getRootDocumentIdFromTeam(team)
  // If this team already existed, it will have a rootDocumentId recorded on it.
  if (existingRootDocumentId !== undefined) {
    return existingRootDocumentId
  } else {
    // This is a new team, so create a new create a new rootDocumentId
    const handle = repo.create()
    const newRootDocumentId = handle.documentId

    storeRootDocumentIdOnTeam(team, newRootDocumentId)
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

const storeRootDocumentIdOnTeam = (team: Auth.Team, id: DocumentId) => {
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

const check = (obj: object) => {
  return Object.entries(obj)
    .map(([key, value]) => `${value ? "■" : "□"} ${key}`)
    .join(" ")
}

export const eventPromise = (emitter: any, event: string) =>
  new Promise<any>(resolve => emitter.once(event, (d: any) => resolve(d)))
