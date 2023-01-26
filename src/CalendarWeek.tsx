import { CalendarDay } from "./CalendarDay"
import { DoneData } from "./types"
import { getDaysOfWeek } from "./util/getDaysOfWeek"

interface CalendarWeekProps {
  dones: DoneData[]
}

export const CalendarWeek = ({ dones }: CalendarWeekProps) => (
  <div className="flex h-full w-full">
    {getDaysOfWeek().map(date => {
      const donesOfDay = dones.filter(d => d.date === date.toString())
      return (
        <CalendarDay key={date.toString()} date={date} dones={donesOfDay} />
      )
    })}
  </div>
)
