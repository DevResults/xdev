import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom"

import { AppFrame } from "./AppFrame"
import { ErrorPage, MyDones, WeeklyDones } from "./pages"

export function AppRoutes() {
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
          element: <WeeklyDones />,
        },
        {
          // Let MyDones be the default page for now
          index: true,
          element: <MyDones />,
        },
      ],
    },
  ])

  return <RouterProvider router={router} />
}
