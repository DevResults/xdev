import { LocalDate } from "@js-joda/core"
import { cx } from "lib/cx"
import { DAY_OF_MONTH, DAY_OF_WEEK, formatDate } from "lib/formatDate"
import { getDaysOfWeek } from "lib/getDaysOfWeek"
import type { Contact } from "schema/Contact"
import { type DoneEntry, type DoneEntryId, type DoneEntryInput } from "schema/DoneEntry"
import { DailyDones } from "./DailyDones"

export const MyWeek = ({ start, dones, onAddDone, onUpdateDone, onDestroyDone, self }: Props) => {
  const days = getDaysOfWeek(start)
  return (
    <div
      className={cx(
        // mobile
        "grid-flow-col grid-cols-[auto_1fr_1fr] grid-rows-7 ",
        // desktop
        "sm:grid-flow-row sm:grid-cols-7 sm:grid-rows-[auto_auto_1fr_auto_1fr]  ",
        // common
        " grid h-full w-full",
      )}
    >
      {days.map(date => {
        const isToday = date.equals(LocalDate.now())

        return (
          <h2
            key={date.toString()}
            className={cx([
              "items-center p-2 text-center tracking-tight",
              // mobile: dark line to right, day & date horizontal
              "flex border-b border-r border-r-black ",
              // desktop: dark line below, day & date vertical
              "sm:flex-col sm:border-r-0 sm:border-b-black",
            ])}
          >
            <span className="block flex-1 p-1 text-xs font-normal uppercase text-neutral-500">
              {formatDate(date, DAY_OF_WEEK)}
            </span>
            <span
              className={cx([
                "flex aspect-square w-10 items-center justify-center rounded-full font-serif text-xl font-bold text-neutral-900",
                { "bg-primary-500 text-white": isToday },
              ])}
            >
              {formatDate(date, DAY_OF_MONTH)}
            </span>
          </h2>
        )
      })}

      <div className="col-span-7 hidden py-3 sm:block">
        <h3>Hours</h3>
      </div>

      {days.map((date, i) => {
        return (
          <div
            key={date.toString()}
            className={cx("border-b border-r border-t ", { "border-l": i === 0 })}
          >
            something
          </div>
        )
      })}

      <div className="col-span-7 hidden py-3 sm:block">
        <h3>Dones</h3>
      </div>

      {days.map((date, i) => {
        const donesOfDay = dones.filter(d => d.date.equals(date))
        return (
          <div
            key={date.toString()}
            className={cx("border-b border-r border-t ", { "border-l": i === 0 })}
          >
            <DailyDones
              dones={donesOfDay}
              {...{ date, onAddDone, onUpdateDone, onDestroyDone, self }}
            />
          </div>
        )
      })}
    </div>
  )
}

type Props = {
  start: LocalDate
  dones: DoneEntry[]
  onAddDone: (input: DoneEntryInput) => void
  onUpdateDone: (done: { id: DoneEntryId } & Pick<DoneEntry, "content" | "likes">) => void
  onDestroyDone: (doneEntryId: DoneEntryId) => void
  self: Contact
}
