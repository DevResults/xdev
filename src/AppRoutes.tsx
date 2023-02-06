import { LocalDate } from "@js-joda/core"
import { DocumentId } from "automerge-repo"
import { useDocument, useRepo } from "automerge-repo-react-hooks"
import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom"

import { AppFrame } from "./AppFrame"
import { useRootDocumentId } from "./hooks"
import { ErrorPage, MyDones, WeeklyDones } from "./pages"
import { selectWeek } from "./store"
import { DoneData, SharedState } from "./types"
import { mapAsync } from "./util"

let effectCount = 0

export function AppRoutes() {
  const rootDocId = useRootDocumentId()
  const repo = useRepo()
  // `state` is our shared state. `state.dones` is a list of ids
  const [state] = useDocument<SharedState>(rootDocId)

  // `dones` is a list of `DoneData` objects
  const [dones, setDones] = useState<DoneData[]>([])

  // any time the state changes (i.e. we have new ids) we update the list of loaded dones
  useEffect(() => {
    if (state === undefined) return
    const dones = state.dones ?? []

    const loadDonesAsynchronously = async () => {
      const key = `loading ${state.dones.length} dones ${effectCount++} `
      console.time(key)
      const loadedDones = await mapAsync(dones, async (id: DocumentId) =>
        repo.find<DoneData>(id).value()
      )
      console.timeEnd(key)
      setDones(loadedDones)
    }
    loadDonesAsynchronously()
  }, [state?.dones.length])

  const { start, end } = useSelector(selectWeek)
  const startStr = start.toString()
  const endStr = end.toString()
  const filteredDones = dones.filter(
    ({ date }) => date >= startStr && date <= endStr
  )

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <AppFrame>
          <Outlet />
        </AppFrame>
      ),
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/dones/weekly",
          element: <WeeklyDones dones={filteredDones} />,
        },
        {
          // Let MyDones be the default page for now
          index: true,
          element: <MyDones dones={filteredDones} />,
        },
      ],
    },
  ])

  return <RouterProvider router={router} />
}
