import { useState, useEffect } from "react"
import { Button } from "../components"
import { useRootDocumentId } from "../hooks/useRootDocumentId"
import { actions } from "../store"
import { useDispatch } from "react-redux"
import { DocumentId } from "@automerge/automerge-repo"
const { setRootDocumentId } = actions

export function Loading() {
  const dispatch = useDispatch()
  const [hung, setHung] = useState(false)
  const rootDocumentId = useRootDocumentId()

  useEffect(() => {
    const timeout = setTimeout(() => {
      setHung(true)
    }, 1000)
    return () => {
      clearTimeout(timeout)
    }
  }, [])

  if (!hung) return null
  return (
    <div className="flex flex-col w-full mt-24 items-center">
      <div className="flex flex-col space-y-3 w-[20em]">
        <h1 className="text-lg font-bold flex items-center space-x-2">
          <span className="block animate-spin rounded-full h-4 w-4 border-2 border-black border-r-gray-200"></span>
          <span>Loading...</span>
        </h1>

        <div className="flex flex-col text-sm space-y-2">
          <p>
            Looking for a team with the following secret code
            <span className="block font-mono font-bold text-black">
              "{rootDocumentId}"
            </span>
          </p>
          <ul className="list-disc list-outside ml-4 ">
            <li>Did you mistype the team's secret code?</li>
            <li>Are you offline? You must be online to join a team.</li>
          </ul>
          <form
            onSubmit={() => {
              dispatch(setRootDocumentId("undefined" as DocumentId))
            }}
          >
            <Button size="xs" type="submit">
              Go back
            </Button>
          </form>
        </div>
      </div>
    </div>
  )
}
