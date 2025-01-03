import type { LocalDate } from "@js-joda/core"
import { Popover, PopoverAnchor, PopoverArrow, PopoverContent } from "@ui/popover"
import { NO_OP } from "lib/constants"
import { $, E, pipe } from "lib/Effect"
import { useState } from "react"
import { ProvidedClients, type ClientCollection } from "schema/ClientCollection"
import type { Contact, ContactId } from "schema/Contact"
import { parseTimeEntry } from "schema/lib/parseTimeEntry"
import { ProvidedProjects, type ProjectCollection } from "schema/ProjectCollection"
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
  const [errors, setErrors] = useState<Error[]>([])

  const entries = $(timeEntries.findBy("date", date)) // for this day
    .filter(({ contactId }) => contactId === self.id) // for this contact

  const focusNext = () => setFocus((f: number) => Math.min(f + 1, entries.length))
  const focusPrev = () => setFocus((f: number) => Math.max(f - 1, 0))

  const contactId = self.id

  const addEntry = (content: string) => {
    const inputs = content.split("\n")

    const [errors, parsedEntries] = $(
      pipe(
        inputsToTimeEntries(inputs, contactId, date),
        E.provideService(ProvidedProjects, projects),
        E.provideService(ProvidedClients, clients),
      ),
    )

    setErrors(errors)
    if (errors.length === 0) {
      for (const entry of parsedEntries) $(timeEntries.add(entry))
      setFocus(entries.length + parsedEntries.length)
    }
  }

  return (
    <>
      {/* the day takes up the available vertical space, and acts as a container for proportionally setting the height of each entry */}
      <ul
        className="relative flex h-full flex-col gap-1 overflow-auto"
        style={{ containerName: "day", containerType: "size" }}
      >
        {/* existing entries */}
        {entries.map(entry => {
          // the container height corresponds to either the greatest number of hours this week, or 8 hours, whichever is longer
          const day = Math.max(longestDay, 60 * 8)
          // set the height proportional the container height
          const height = Math.round((entry.duration / day) * 100) * 0.8 // leave space for the input
          return (
            <li key={entry.id} className="" style={{ minHeight: `max(${height}cqh,1em)` }}>
              <TimeEntryDisplay key={entry.id} timeEntry={entry} self={self} />
            </li>
          )
        })}
        <Popover open={errors.length > 0}>
          <PopoverAnchor asChild>
            <li className="min-h-[2rem] grow">
              <TimeEntryInput
                key={entries.length} // this way we get a new instance after adding a done
                content=""
                isFocused={focus === entries.length}
                index={entries.length}
                onFocus={setFocus}
                onFocusNext={focusNext}
                onFocusPrev={focusPrev}
                onDestroy={() => setErrors([])}
                onChange={addEntry}
              />
            </li>
          </PopoverAnchor>
          <PopoverContent asChild side="top" className="p-0">
            <div className="flex flex-col gap-1 bg-danger p-2 ">
              <PopoverArrow className="-mt-1 h-3 w-4 fill-danger" />
              {errors.map((error, i) => (
                <div key={i} className="flex flex-row gap-1 leading-tight text-white">
                  <span className="text-sm">
                    <IconExclamationCircleFilled className="text-white" />
                  </span>
                  <span className="text-sm">{error.message}</span>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </ul>
    </>
  )
}

const inputsToTimeEntries = (inputs: string[], contactId: ContactId, date: LocalDate) => {
  return E.gen(function* () {
    const projects = yield* ProvidedProjects
    const clients = yield* ProvidedClients

    const [errors, entries] = yield* E.partition(inputs, input => {
      return E.gen(function* () {
        const entry = yield* pipe(
          { contactId, date, input },
          parseTimeEntry,
          E.provideService(ProvidedProjects, projects),
          E.provideService(ProvidedClients, clients),
        )

        return entry
      })
    })

    return [errors, entries] as const
  })
}

type Props = {
  date: LocalDate
  timeEntries: TimeEntryCollection
  projects: ProjectCollection
  clients: ClientCollection
  longestDay: number
  self: Contact
}
