import { useSelector } from "react-redux"
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom"
import { useLiveQuery } from "dexie-react-hooks"
import { AppFrame } from "./AppFrame"

import { useDones } from "./hooks"
import { ErrorPage, TeamDones, MyDones, Login } from "./pages"
import { PrivateRoute } from "./PrivateRoute"
import { selectWeek } from "./store"
import type { DoneData } from "./types"

export function App() {
  const { forDateRange } = useDones()
  const { start, end } = useSelector(selectWeek)
  const filteredDones = useLiveQuery<DoneData[], DoneData[]>(
    async () => forDateRange(start, end),
    [start, end],
    []
  )

  const router = createBrowserRouter([
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/",
      element: (
        <PrivateRoute>
          <AppFrame>
            <Outlet />
          </AppFrame>
        </PrivateRoute>
      ),
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/dones/team",
          element: <TeamDones dones={filteredDones} />,
        },
        {
          // Let MyDones be the default page for now
          index: true,
          element: <MyDones dones={filteredDones} />,
        },
      ],
    },
  ])

  return (
    <div className="p-2 h-screen flex">
      <RouterProvider router={router} />
    </div>
  )
}
