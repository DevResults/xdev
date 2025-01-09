import type { LocalDate } from "@js-joda/core"
import { $ } from "lib/Effect"
import type { Contact } from "schema/Contact"
import type { TimeEntryCollection } from "schema/TimeEntryCollection"
import { TimeEntryDisplay } from "./TimeEntryDisplay"

/** Displays a single day of the current user's timeentries */
export const DailyTimeEntries = ({ date, timeEntries, longestDay, self }: Props) => {
  // const isToday = date.equals(LocalDate.now())

  // const [focus, setFocus] = useState<number>(-1) // nothing focused by default

  const entries = $(timeEntries.findBy("date", date)) // for this day
    .filter(({ contactId }) => contactId === self.id) // for this contact

  // const focusNext = () => setFocus((f: number) => Math.min(f + 1, entries.length))
  // const focusPrev = () => setFocus((f: number) => Math.max(f - 1, 0))

  return (
    <>
      {/* the day takes up the available vertical space, and acts as a container for proportionally setting the height of each entry */}
      <ul className="flex h-full flex-col gap-2 p-2" style={{ containerType: "size" }}>
        {/* existing entries */}
        {entries.map(entry => {
          const day = Math.max(longestDay, 60 * 8)
          const height = Math.round((entry.duration / day) * 100)
          return (
            // set the height to a percentage of the container height
            <div key={entry.id} className="min-h-[2.5em]" style={{ height: `${height}cqh` }}>
              <TimeEntryDisplay
                key={entry.id}
                timeEntry={entry}
                projectColor="" // {timeEntries.}
                self={self}
              />
            </div>
          )
        })}

        <li className="min-h-[2rem] grow py-1">
          <div className=""></div>
        </li>
      </ul>
    </>
  )
}

type Props = {
  date: LocalDate
  timeEntries: TimeEntryCollection
  longestDay: number
  self: Contact
}
