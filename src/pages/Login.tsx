import {
  stringifyAutomergeUrl,
  type DocumentId,
} from "@automerge/automerge-repo"
import { useRepo } from "@automerge/automerge-repo-react-hooks"
import cx from "classnames"
import { useRef } from "react"
import { Button, UserSelect } from "../components"
import { type SharedState } from "../types"
import { getRootDocumentId, setRootDocumentId } from "../util"

export function Login() {
  const rootDocumentId = getRootDocumentId()
  console.log({ rootDocumentId })
  const repo = useRepo()

  const input = useRef<HTMLInputElement>(null)
  const inputTeamName = useRef<HTMLInputElement>(null)

  /** Create a new root document and use its id  */
  const createTeam = () => {
    // create an empty document
    const handle = repo.create<SharedState>()

    // set its initial state
    handle.change(s => (s.dones = []))

    // get the document id
    const id = handle.url

    setRootDocumentId(id)
  }

  const joinTeam = () => {
    const id = input.current?.value as DocumentId

    if (id && id.length > 0) setRootDocumentId(id)
  }

  const clearTeam = () => {
    setRootDocumentId(undefined)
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
          <div>
            <UserSelect />
          </div>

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
            onSubmit={joinTeam}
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
                type="submit"
                size="xs"
                color="primary"
                className="justify-center"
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
            onSubmit={createTeam}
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
                type="submit"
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
