import { LocalDate } from "@js-joda/core"
import { DocumentId } from "automerge-repo"
import { CalendarDay } from "./CalendarDay"
import { DoneData } from "./types"
import { getDaysOfWeek } from "./util/getDaysOfWeek"

export const CalendarWeek = ({ start, dones, onDestroyDone }: Props) => (
  <div className="flex h-full w-full border border-gray-300 divide-x divide-gray-300">
    {getDaysOfWeek(start).map(date => {
      const donesOfDay = dones.filter(d => d.date === date.toString())
      return (
        <CalendarDay
          key={date.toString()}
          date={date}
          dones={donesOfDay}
          onDestroyDone={onDestroyDone}
        />
      )
    })}
  </div>
)

interface Props {
  start: LocalDate
  dones: DoneData[]
  onDestroyDone: (id: DocumentId) => void
}
