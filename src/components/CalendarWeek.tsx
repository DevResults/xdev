import { LocalDate } from "@js-joda/core"
import { DocumentId } from "automerge-repo"
import cx from "classnames"

import { CalendarDay } from "./CalendarDay"
import { DoneData } from "../types"
import { getDaysOfWeek } from "../util/getDaysOfWeek"

export const CalendarWeek = ({ start, dones, onDestroyDone }: Props) => (
  <div
    className={cx(
      // mobile
      "grid grid-cols-[auto_1fr] ",
      // desktop
      "sm:grid-cols-7 sm:grid-rows-[auto_1fr] sm:grid-flow-col sm:divide-x ",
      // common
      "h-full w-full border border-b-0"
    )}
  >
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
