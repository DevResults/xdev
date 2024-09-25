import { type LocalDate } from "@js-joda/core"
import { cx } from "lib/cx"
import { getDaysOfWeek } from "lib/getDaysOfWeek"
import { type DoneEntry } from "../schema/DoneEntry"
import { CalendarDay } from "./CalendarDay"

export const CalendarWeek = ({ start, dones }: Props) => (
  <div
    className={cx(
      // mobile
      "grid grid-cols-[auto_1fr] ",
      // desktop
      "sm:grid-flow-col sm:grid-cols-7 sm:grid-rows-[auto_1fr] sm:divide-x ",
      // common
      "-ml-px h-full w-full",
    )}
  >
    {getDaysOfWeek(start).map(date => {
      const donesOfDay = dones.filter(d => d.date.equals(date))
      return <CalendarDay key={date.toString()} date={date} dones={donesOfDay} />
    })}
  </div>
)

type Props = {
  start: LocalDate
  dones: DoneEntry[]
}
