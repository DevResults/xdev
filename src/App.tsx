import { useSelector } from "react-redux"
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom"
import { AppFrame } from "./AppFrame"

import { UserSelect } from "./components"
import { useDones } from "./hooks"
import { ErrorPage, TeamDones, MyDones } from "./pages"
import { selectUserId, selectWeek } from "./store"

export function App() {
  const userId = useSelector(selectUserId)

  const { forDateRange } = useDones()
  const { start, end } = useSelector(selectWeek)
  const filteredDones = forDateRange(start, end)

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
      {userId ? <RouterProvider router={router} /> : <UserSelect />}
    </div>
  )
}
