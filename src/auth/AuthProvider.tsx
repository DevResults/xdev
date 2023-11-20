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
import {
  actions,
  selectDevice,
  selectRootDocumentId,
  selectTeamId,
  selectUserName,
  selectUser,
} from "../store"
import { AuthState } from "../types"
import { FirstUseSetup } from "./FirstUseSetup"
import { RequestUserName } from "./RequestUserName"
import { getDeviceNameFromUA } from "./getDeviceNameFromUA"
import { assert } from "./assert"
import { FirstUseWrapper } from "./FirstUseWrapper"

const { setDevice, setUser, setTeamId, setUserName } = actions

const storage = new IndexedDBStorageAdapter()

export const authContext = createContext<AuthState | null>(null)

export const AuthProvider = ({ children }: Props) => {
  const dispatch = useDispatch()
  const device = useSelector(selectDevice)
  const userName = useSelector(selectUserName)
  const user = useSelector(selectUser)
  const teamId = useSelector(selectTeamId)
  const rootDocumentId = useSelector(selectRootDocumentId)

  const [team, setTeam] = useState<Auth.Team>()
  const [auth, setAuth] = useState<LocalFirstAuthProvider>()
  const [repo, setRepo] = useState<Repo>()
  const [serverReady, setServerReady] = useState(false)

  useEffect(() => {
    if (team === undefined) return
    const ensureServerIsOnTeam = async () => {
      console.log("ensuring server is on team")
      // if the server is not already on the team, add it
      const serverOnTeam = team
        .servers() //
        .find(server => server.host === getSyncServerDomain())
      if (serverOnTeam === undefined) {
        console.log("adding server to team")
        await addServerToTeam(team)
        setServerReady(true)
        console.log("done adding server to team")

        // TODO: make sure that we're not getting into a race condition here between the server
        // having the team and the client starting to try to connect to it
      } else {
        console.log("server already on team")
      }
    }

    ensureServerIsOnTeam()
  }, [team])

  useEffect(() => {
    if (device === undefined || team === undefined) return
    if (auth === undefined) {
      const auth = new LocalFirstAuthProvider({ user, device, storage })
      console.log("created auth")
      setAuth(auth)
      return
    }

    if (repo === undefined) {
      // Create and wrap network adapter for authenticated peer communication
      if (serverReady) {
        console.log("serverReady")
        const shouldAutoReconnect = true
        const socketAdapter = auth.wrap(
          new BrowserWebSocketClientAdapter(
            getSyncServerWebsocketUrl(),
            shouldAutoReconnect
          )
        )

        // Create new automerge-repo with broadcast channel and websocket adapters
        setRepo(
          new Repo({
            peerId: device.deviceName as PeerId,
            // network: [new BroadcastChannelNetworkAdapter(), socketAdapter],
            network: [socketAdapter],
            storage: storage,
          })
        )
        console.log("created repo")
      }
    }
  }, [team, serverReady, auth, repo])

  console.log(
    "Rendering AuthProvider",
    check({ userName, device, user, team, teamId, auth, repo })
  )

  if (userName === undefined || device === undefined) {
    return (
      <FirstUseWrapper>
        <RequestUserName
          onSubmit={(userName: string) => {
            dispatch(setUserName(userName))
            console.log("setUserName", userName)

            const deviceName = getDeviceNameFromUA()
            const device = Auth.createDevice(userName, deviceName)
            dispatch(setDevice(device))
          }}
        />
      </FirstUseWrapper>
    )
  }

  if (user === undefined || teamId === undefined) {
    return (
      <FirstUseWrapper>
        <FirstUseSetup
          userName={userName}
          onSetup={(newUser: Auth.UserWithSecrets, newTeam: Auth.Team) => {
            dispatch(setUser(newUser))
            dispatch(setTeamId(newTeam.id))

            // TODO: when adding a device for an existing user, we won't have the user info until
            // we connect and get the team.

            console.log("got team and user, creating auth %o", { newUser })
            const auth = new LocalFirstAuthProvider({
              user: newUser,
              device,
              storage,
            })
            auth.addTeam(newTeam)
            setAuth(auth)
            setTeam(newTeam)
          }}
        />
      </FirstUseWrapper>
    )
  }

  // if (rootDocumentId === undefined) {
  //   const rootDocumentId = getRootDocumentId(team, repo)
  //   dispatch(setRootDocumentId(rootDocumentId))
  //   return <p>Creating rootDocumentId...</p>
  // }

  return "Success!"
  // return (
  //   <authContext.Provider value={{ device, user, team, auth }}>
  //     <RepoContext.Provider value={repo}>
  //       <DbProvider rootDocumentId={rootDocumentId}>
  //         <App />
  //       </DbProvider>
  //     </RepoContext.Provider>
  //   </authContext.Provider>
  // )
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
