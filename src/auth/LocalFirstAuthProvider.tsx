import { Repo } from "@automerge/automerge-repo"
import { RepoContext } from "@automerge/automerge-repo-react-hooks"
import * as Auth from "@localfirst/auth"
import { AuthProvider } from "@localfirst/auth-provider-automerge-repo"
import { createContext, useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useRootDocumentId } from "../hooks/useRootDocumentId"
import {
  actions,
  selectDevice,
  selectTeamId,
  selectUser,
  selectUserName,
} from "../store"
import { AuthState } from "../types"
// import { FirstUseSetup } from "./FirstUseSetup"
// import { FirstUseWrapper } from "./FirstUseWrapper"
// import { LoadStatus } from "./LoadStatus"
// import { RequestUserName } from "./RequestUserName"
// import { addServerToTeam } from "./addServerToTeam"
// import { createRepoWithAuth } from "./createRepoWithAuth"
// import { getRootDocumentId } from "./getRootDocumentId"

const { setDevice, setUser, setTeamId, setUserName, setRootDocumentId } =
  actions

export const authContext = createContext<AuthState | null>(null)

export const LocalFirstAuthProvider = ({ children }: Props) => {
  const dispatch = useDispatch()
  const device = useSelector(selectDevice)
  const userName = useSelector(selectUserName)
  const user = useSelector(selectUser)
  const teamId = useSelector(selectTeamId)
  const rootDocumentId = useRootDocumentId()

  const [team, setTeam] = useState<Auth.Team>()
  const [auth, setAuth] = useState<AuthProvider>()
  const [repo, setRepo] = useState<Repo>()

  // useEffect(
  //   () => {
  //     if (device && user && teamId && (!auth || !repo)) {
  //       // We've used the app before. Instantiate the auth provider and the repo, get the team from the auth provider's storage.
  //       createRepoWithAuth(user, device).then(({ auth, repo }) => {
  //         const team = auth.getTeam(teamId)
  //         const rootDocumentId = getRootDocumentId(team, repo)
  //         dispatch(setRootDocumentId(rootDocumentId))
  //         setTeam(team)
  //         setAuth(auth)
  //         setRepo(repo)
  //       })
  //     }
  //   },
  //   [] // only run this effect on first render
  // )

  // if (!userName)
  //   return (
  //     <FirstUseWrapper>
  //       <RequestUserName
  //         onSubmit={(userName: string) => {
  //           dispatch(setUserName(userName))
  //         }}
  //       />
  //     </FirstUseWrapper>
  //   )

  // // scenarios:

  // if (!device || !user || !teamId) {
  //   // first time using the app: obtain device, user, and team
  //   return (
  //     <FirstUseWrapper>
  //       <FirstUseSetup
  //         userName={userName}
  //         onSetup={async (device, user, team) => {
  //           const { auth, repo } = await createRepoWithAuth(user, device)
  //           await addServerToTeam(team)
  //           auth.addTeam(team)
  //           const rootDocumentId = getRootDocumentId(team, repo)

  //           // Store these in local storage
  //           dispatch(setUser(user))
  //           dispatch(setDevice(device))
  //           dispatch(setTeamId(team.id))
  //           dispatch(setRootDocumentId(rootDocumentId))

  //           // Store these in component state
  //           setTeam(team)
  //           setAuth(auth)
  //           setRepo(repo)
  //         }}
  //       />
  //     </FirstUseWrapper>
  //   )
  // }

  // if (rootDocumentId && repo && team && auth) {
  //   return (
  //     <authContext.Provider value={{ device, user, team, auth }}>
  //       <RepoContext.Provider value={repo}>{children}</RepoContext.Provider>
  //     </authContext.Provider>
  //   )
  // }
  // return (
  //   <LoadStatus objects={{ user, device, team, auth, repo, rootDocumentId }} />
  // )

  return null
}

type Props = {
  userName?: string
  deviceName?: string
  children?: React.ReactNode
}
