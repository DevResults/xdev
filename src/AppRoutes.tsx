import { LocalDate } from "@js-joda/core"
import { useState } from "react"
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom"

import { AppFrame } from "./AppFrame.js"
import ErrorPage from "./ErrorPage.js"

import { MyDones } from "./MyDones.js"
import { getSunday } from "./util/getSunday.js"
import { WeeklyDones } from "./WeeklyDones.js"

export function AppRoutes({ onLogout, userId }: AppRoutesProps) {
  const today = LocalDate.now()
  const [week, setWeek] = useState({
    startOfWeek: getSunday(today),
    endOfWeek: getSunday(today).plusDays(6),
  })

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <AppFrame {...{ onLogout, week, setWeek, userId }}>
          <Outlet />
        </AppFrame>
      ),
      errorElement: <ErrorPage />,
      children: [
        {
          path: "/dones/weekly",
          element: (
            <WeeklyDones
              {...{ start: week.startOfWeek, end: week.endOfWeek }}
            />
          ),
        },
        {
          // Let MyDones be the default page for now
          index: true,
          element: (
            <MyDones {...{ start: week.startOfWeek, end: week.endOfWeek }} />
          ),
        },
      ],
    },
  ])

  return <RouterProvider router={router} />
}

interface AppRoutesProps {
  userId: string
  onLogout: () => void
}
