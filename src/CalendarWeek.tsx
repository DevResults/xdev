import { CalendarDay } from "./CalendarDay"
import { getSunday } from "./util/getSunday"
import { DoneData } from "./types"

interface CalendarWeekProps {
  dones: DoneData[]
}

export const CalendarWeek = ({ dones }: CalendarWeekProps) => {
  const todayDate = new Date()
  const firstDayOfWeek: Date = getSunday(todayDate)
  const daysOfWeek: Date[] = []
  for (let i = 0; i < 7; i++) {
    let date = new Date(
      Date.UTC(
        firstDayOfWeek.getFullYear(),
        firstDayOfWeek.getMonth(),
        firstDayOfWeek.getUTCDate() + i
      )
    )
    daysOfWeek.push(date)
  }
  return (
    <div className="flex h-full w-full">
      {daysOfWeek.map(dayOfWeek => {
        const donesOfDay = dones.filter(d => {
          return (
            new Date(Date.parse(d.date)).toISOString() ===
            dayOfWeek.toISOString()
          )
        })
        return (
          <CalendarDay
            key={dayOfWeek.toUTCString()}
            date={dayOfWeek}
            dones={donesOfDay}
          />
        )
      })}
    </div>
  )
}
