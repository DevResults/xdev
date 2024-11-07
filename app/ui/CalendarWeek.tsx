import { type LocalDate } from "@js-joda/core"
import { cx } from "lib/cx"
import { getDaysOfWeek } from "lib/getDaysOfWeek"
import type { Contact } from "schema/Contact"
import { type DoneEntry, type DoneEntryId, type DoneEntryInput } from "schema/DoneEntry"
import { CalendarDay } from "./CalendarDay"

export const CalendarWeek = ({
  start,
  dones,
  onAddDone,
  onUpdateDone,
  onDestroyDone,
  self,
}: Props) => (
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
      return (
        <CalendarDay
          key={date.toString()}
          dones={donesOfDay}
          {...{ date, onAddDone, onUpdateDone, onDestroyDone, self }}
        />
      )
    })}
  </div>
)

type Props = {
  start: LocalDate
  dones: DoneEntry[]
  onAddDone: (input: DoneEntryInput) => void
  onUpdateDone: (done: { id: DoneEntryId } & Pick<DoneEntry, "content" | "likes">) => void
  onDestroyDone: (doneEntryId: DoneEntryId) => void
  self: Contact
}
