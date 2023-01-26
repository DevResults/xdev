import { CalendarDay } from "./CalendarDay"
import { DoneData } from "./types"

interface CalendarWeekProps {
  dones: DoneData[]
}

function getSunday(d: Date) {
  var day = d.getDay(),
    diff = d.getDate() - day
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), diff))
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
    <div className="flex h-screen pt-2 pb-96 bg-primary-50">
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
