import type { LocalDate } from "@js-joda/core"
import { $ } from "lib/Effect"
import { useState } from "react"
import { type ClientCollection } from "schema/ClientCollection"
import type { Contact } from "schema/Contact"
import { type ProjectCollection } from "schema/ProjectCollection"
import type { TimeEntryCollection } from "schema/TimeEntryCollection"
import { TimeEntryDisplay } from "./TimeEntryDisplay"
import { TimeEntryInput } from "./TimeEntryInput"

/** Displays a single day of the current user's timeentries */
export const DailyTimeEntries = ({
  date,
  timeEntries,
  projects,
  clients,
  longestDay,
  self,
}: Props) => {
  const [focus, setFocus] = useState<number>(-1) // nothing focused by default

  const entries = $(timeEntries.findBy("date", date)) // for this day
    .filter(({ contactId }) => contactId === self.id) // for this contact

  const focusNext = () => setFocus((f: number) => f + 1)
  const focusPrev = () => setFocus((f: number) => Math.max(f - 1, 0))
  const discard = () => setFocus(-1)

  return (
    <>
      {/* the day takes up the available vertical space, and acts as a container for proportionally setting the height of each entry */}
      <ul
        className="relative flex h-full flex-col gap-1 overflow-auto"
        style={{ containerName: "day", containerType: "size" }}
      >
        {/* existing entries */}
        {entries.map((timeEntry, index) => {
          // the container height corresponds to either the greatest number of hours this week, or 8 hours, whichever is longer
          const day = Math.max(longestDay, 60 * 8)
          const height = Math.round((timeEntry.duration / day) * 100) * 0.8 // leave space for the input
          return (
            <li
              key={timeEntry.id}
              className=""
              style={{ minHeight: `max(${height}cqh,1em)` }}
              onDoubleClick={e => {
                setFocus(index)
                e.preventDefault()
              }}
            >
              {focus === index ?
                <TimeEntryInput
                  content={timeEntry.input}
                  index={index}
                  self={self}
                  date={date}
                  projects={projects}
                  clients={clients}
                  isFocused={focus === index}
                  onFocus={setFocus}
                  onFocusNext={focusNext}
                  onFocusPrev={focusPrev}
                  onDestroy={() => $(timeEntries.destroy(timeEntry.id))}
                  onCommit={e => $(timeEntries.update({ ...e, id: timeEntry.id }))}
                  onDiscard={discard}
                />
              : <TimeEntryDisplay key={index} timeEntry={timeEntry} self={self} />}
            </li>
          )
        })}
        {/* Input for new entry */}
        <li className="min-h-[2rem] grow">
          <TimeEntryInput
            key={entries.length} // this way we get a new instance after adding a done
            content=""
            index={entries.length}
            self={self}
            date={date}
            projects={projects}
            clients={clients}
            isFocused={focus === entries.length}
            onFocus={setFocus}
            onFocusNext={focusNext}
            onFocusPrev={focusPrev}
            onCommit={e => $(timeEntries.add(e))}
            onDiscard={discard}
          />
        </li>
      </ul>
    </>
  )
}

type Props = {
  date: LocalDate
  timeEntries: TimeEntryCollection
  projects: ProjectCollection
  clients: ClientCollection
  longestDay: number
  self: Contact
}
