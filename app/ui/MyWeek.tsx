import { LocalDate } from "@js-joda/core"
import { cx } from "lib/cx"
import { $ } from "lib/Effect"
import { DAY_OF_MONTH, DAY_OF_WEEK, formatDate } from "lib/formatDate"
import { getDaysOfWeek } from "lib/getDaysOfWeek"
import { isWeekend } from "lib/isWeekend"
import type { ClientCollection } from "schema/ClientCollection"
import type { Contact } from "schema/Contact"
import type { DoneEntryCollection } from "schema/DoneEntryCollection"
import type { ProjectCollection } from "schema/ProjectCollection"
import type { TimeEntryCollection } from "schema/TimeEntryCollection"
import { formatDuration } from "../lib/formatDuration"
import { DailyDones } from "./DailyDones"
import { DailyTimeEntries } from "./DailyTimeEntries"

export const MyWeek = ({
  start,
  showWeekends = false,
  doneEntries,
  timeEntries,
  projects,
  clients,
  self,
}: Props) => {
  const days = getDaysOfWeek(start).filter(date => showWeekends || !isWeekend(date))

  const myTimeEntries = $(timeEntries.findBy("week", start)) // for the week being shown
    // only my entries
    .filter(({ contactId }) => contactId === self.id)

  const dailyTotals = myTimeEntries.reduce<Record<string, number>>((acc, { date, duration }) => {
    const day = date.toString()
    return {
      ...acc,
      [day]: (acc[day] || 0) + duration,
    }
  }, {})

  // find the longest day to set the height of the time entries
  const longestDay = Math.max(...Object.values(dailyTotals))

  return (
    <div
      className={cx(
        // mobile
        "grid-flow-col grid-cols-[auto_1fr_1fr]  ",
        { "grid-rows-7": showWeekends },
        { "grid-rows-5": !showWeekends },
        // desktop
        "sm:grid-flow-row sm:grid-rows-[auto_auto_1fr_auto_auto_1fr] ",
        { "sm:grid-cols-7": showWeekends },
        { "sm:grid-cols-5": !showWeekends },
        // common
        " grid h-full w-full",
      )}
    >
      {/* DAYS OF WEEK HEADINGS */}

      {days.map(date => {
        const isToday = date.equals(LocalDate.now())

        return (
          <h2
            key={date.toString()}
            className={cx(
              "items-center p-2 text-center tracking-tight",
              // mobile: dark line to right, day & date horizontal
              "flex border-b border-r border-r-black ",
              // desktop: dark line below, day & date vertical
              "sm:flex-col sm:border-r-0 sm:border-b-black",
              { "bg-neutral-50": isWeekend(date) },
            )}
          >
            {/* day of week */}
            <span className="block flex-1 p-1 text-xs font-normal uppercase text-neutral-500">
              {formatDate(date, DAY_OF_WEEK)}
            </span>
            {/* day of month */}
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

      {/* HOURS */}

      <h3 className="col-span-full hidden py-3 sm:block">Hours</h3>
      {days.map(date => (
        <div
          key={date.toString()}
          className={cx("pr-2", {
            "bg-neutral-50": isWeekend(date),
          })}
        >
          <DailyTimeEntries {...{ timeEntries, projects, clients, date, self, longestDay }} />
        </div>
      ))}

      {/* daily totals */}
      {days.map(date => (
        <div
          key={date.toString()}
          className={cx("mt-2", {
            "bg-neutral-50": isWeekend(date),
          })}
        >
          <div className="flex flex-row gap-px text-sm font-semibold text-neutral-600">
            <IconStopwatch />
            {formatDuration(dailyTotals[date.toString()] || 0)}
          </div>
        </div>
      ))}

      {/* DONES */}

      <h3 className="col-span-full hidden py-3 sm:block">Dones</h3>
      {days.map((date, i) => {
        return (
          <div
            key={date.toString()}
            className={cx("overflow-auto border-b border-r border-t", {
              "border-l": i === 0,
              "bg-neutral-50": isWeekend(date),
            })}
          >
            <DailyDones {...{ doneEntries, date, self }} />
          </div>
        )
      })}
    </div>
  )
}

type Props = {
  start: LocalDate
  showWeekends?: boolean
  doneEntries: DoneEntryCollection
  timeEntries: TimeEntryCollection
  projects: ProjectCollection
  clients: ClientCollection
  self: Contact
}
