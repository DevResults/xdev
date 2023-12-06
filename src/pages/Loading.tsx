import type { DocumentId } from "@automerge/automerge-repo"
import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { Button } from "../components/Button"
import { Spinner } from "../components/Spinner"
import { actions } from "../store/reducer"

const { setRootDocumentId } = actions

export function Loading() {
  const dispatch = useDispatch()
  const [hung, setHung] = useState(false)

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
          <Spinner />
          <span>Loading...</span>
        </h1>
        <div className="flex flex-col text-sm space-y-2">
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
