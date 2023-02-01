import { LocalDate } from "@js-joda/core"
import { useState } from "react"
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom"

import { AppFrame } from "./AppFrame.js"
import ErrorPage from "./ErrorPage.js"
import { MyDones } from "./MyDones.js"
import { getSunday } from "./util/getSunday.js"
import { WeeklyDones } from "./WeeklyDones.js"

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
