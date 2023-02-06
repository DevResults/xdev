import { useSelector } from "react-redux"
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom"

import { AppFrame } from "./AppFrame"
import { useDonesSlow } from "./hooks"
import { ErrorPage, MyDones, TeamDones } from "./pages"
import { selectWeek } from "./store"

export function AppRoutes() {
  // temporary lifted state until we can sort out performance on loading donedata
  const { forDateRange } = useDonesSlow()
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

  return <RouterProvider router={router} />
}
