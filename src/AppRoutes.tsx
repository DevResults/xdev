import { LocalDate } from "@js-joda/core"
import { useState } from "react"
import { createBrowserRouter, RouterProvider } from "react-router-dom"

import { AppFrame } from "./AppFrame.js"

import { MyDones } from "./MyDones.js"
import { getSunday } from "./util/getSunday.js"
import { WeeklyDones } from "./WeeklyDones.js"

export function AppRoutes({ onLogout, userId }: AppRoutesProps) {
  const [consolidate, setConsolidate] = useState(false)
  const today = LocalDate.now()
  const [week, setWeek] = useState({
    startOfWeek: getSunday(today),
    endOfWeek: getSunday(today).plusDays(6),
  })

  const onConsolidate = () => {
    setConsolidate(!consolidate)
  }

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <AppFrame
          {...{ onLogout, consolidate, onConsolidate, week, setWeek, userId }}
        >
          {consolidate ? (
            <WeeklyDones
              {...{ start: week.startOfWeek, end: week.endOfWeek }}
            />
          ) : (
            <MyDones {...{ start: week.startOfWeek, end: week.endOfWeek }} />
          )}
        </AppFrame>
      ),
    },
  ])

  return <RouterProvider router={router} />
}

interface AppRoutesProps {
  userId: string
  onLogout: () => void
}
