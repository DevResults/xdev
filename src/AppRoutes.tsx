import { LocalDate } from "@js-joda/core"
import { useState } from "react"
import { AppFrame } from "./AppFrame"

import { MyDones } from "./MyDones.js"
import { getSunday } from "./util/getSunday"
import { WeeklyDones } from "./WeeklyDones"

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

  return (
    <AppFrame
      {...{ onLogout, consolidate, onConsolidate, week, setWeek, userId }}
    >
      {consolidate ? (
        <WeeklyDones {...{ start: week.startOfWeek, end: week.endOfWeek }} />
      ) : (
        <MyDones {...{ start: week.startOfWeek, end: week.endOfWeek }} />
      )}
    </AppFrame>
  )
}

interface AppRoutesProps {
  userId: string
  onLogout: () => void
}
