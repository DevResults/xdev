import { type DocumentId } from "@automerge/automerge-repo"
import { useRepo } from "@automerge/automerge-repo-react-hooks"
import * as Auth from "@localfirst/auth"
import cx from "classnames"
import { useRef } from "react"
import { useDispatch } from "react-redux"
import { Button } from "../components"
import { useAuth } from "../hooks/useAuth"
import type { SharedState } from "../types"
import { useRootDocumentId } from "../hooks/useRootDocumentId"
import { actions } from "../store"

const { setRootDocumentId } = actions

export function Login() {
  const dispatch = useDispatch()
  const authState = useAuth()
  const rootDocumentId = useRootDocumentId()
  console.log({ rootDocumentId })
  const repo = useRepo()

  const input = useRef<HTMLInputElement>(null)
  const inputTeamName = useRef<HTMLInputElement>(null)

  const addServerToTeam = async (team: Auth.Team) => {
    const urlBase = `${window.location.protocol}//${window.location.hostname}:3030`
    console.log(urlBase)
    // get the server's public keys
    const response = await fetch(`${urlBase}/keys`)
    const keys = (await response.json()) as Auth.Keyset

    // add the server's public keys to the team
    team.addServer({ host: window.location.hostname, keys })

    // register the team with the server
    await fetch(`${urlBase}/teams`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        serializedGraph: team.save(),
        teamKeyring: team.teamKeyring(),
      }),
    })
  }

  /** Create a new root document and use its id  */
  const createTeam = async () => {
    const teamName = inputTeamName.current?.value
    console.log("createTeam", teamName)

    if (teamName === undefined) return

    // create a new team
    const team = Auth.createTeam(teamName, {
      user: authState?.user,
      device: authState?.device,
    }) as Auth.Team
    console.log("new team", team.id)

    // add new team to authProvider & AuthState
    await authState?.auth?.addTeam(team)

    // TODO: add sync server to team (before or after adding team to authProvider?)
    await addServerToTeam(team)

    // create an empty document
    const handle = repo.create<SharedState>()

    // set its initial state
    handle.change(s => {
      s.dones = []
    })

    // get the document id
    const id = handle.documentId

    team.addMessage({ type: "ROOT_DOCUMENT_ID", payload: id })

    console.log("team messages", team.messages())

    dispatch(setRootDocumentId(id))

    // setAuthState((prev: any) => ({
    //   ...prev,
    //   team,
    // }))

    // update LocalState
    // dispatch(saveAuthData({ ...authState, team }))
  }

  const joinTeam = () => {
    const id = input.current?.value as DocumentId

    // TODO: call Auth.joinTeam
    // TODO: add team to authProvider & AuthState

    if (id && id.length > 0) setRootDocumentId(id)
  }

  const clearTeam = () => {
    dispatch(setRootDocumentId("undefined" as DocumentId))
  }

  const isDevelopment =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1"

  return (
    <div className="flex flex-col w-full justify-center items-center pb-24 ">
      <div>
        <img src="/icon-128x128.png" className="w-24" />
      </div>
      <h1 className="text-xl font-extrabold p-3">Welcome to XDev</h1>
      {rootDocumentId ? (
        <>
          {/* if docId is present, "log in" by choosing a user */}
          <div>{/* <UserSelect /> */}</div>

          {/* in development, expose option to clear docId */}
          {isDevelopment ? (
            <form className="mt-8">
              <Button type="submit" size="xs" onClick={clearTeam}>
                Reset
              </Button>
            </form>
          ) : null}
        </>
      ) : (
        <>
          {/* if no docId is present, request it */}
          <form
            className={cx([
              "flex flex-col space-y-4 border rounded-md p-6 m-6",
              "w-full",
              "sm:w-[30em]",
            ])}
          >
            <p className="text-center text-sm font-bold">
              Enter your team's secret code:
            </p>
            <div
              className={cx([
                "flex w-full ",
                "flex-col space-y-2",
                "sm:flex-row sm:space-x-2",
              ])}
            >
              <input
                ref={input}
                autoFocus={true}
                type="text"
                className={cx([
                  "border flex-grow py-1 px-3 rounded-md font-mono",
                  "text-xs",
                  "sm:text-sm",
                ])}
                placeholder="xxxxxxxxxxxxxxxxxxxxxx"
              />
              <Button
                type="button"
                size="xs"
                color="primary"
                className="justify-center"
                onClick={joinTeam}
              >
                Join
              </Button>
            </div>
          </form>
          <div className="p-3 text-xs">OR</div>
          <form
            className={cx([
              "flex flex-col space-y-4 border rounded-md p-6 m-6",
              "w-full",
              "sm:w-[30em]",
            ])}
          >
            <p className="text-center text-sm font-bold">Create a new team:</p>
            <div
              className={cx([
                "flex w-full ",
                "flex-col space-y-2",
                "sm:flex-row sm:space-x-2",
              ])}
            >
              <input
                ref={inputTeamName}
                type="text"
                className={cx([
                  "border flex-grow py-1 px-3 rounded-md font-mono",
                  "text-xs",
                  "sm:text-sm",
                ])}
                placeholder="e.g. DevResults"
              />
              <Button
                type="button"
                onClick={createTeam}
                size="xs"
                color="primary"
                className="justify-center"
              >
                Create
              </Button>
            </div>
          </form>
        </>
      )}
    </div>
  )
}
