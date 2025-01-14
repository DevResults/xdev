import type { LocalDate } from "@js-joda/core"
import { Popover, PopoverAnchor, PopoverArrow, PopoverContent } from "@ui/popover"
import { $, E, Either } from "lib/Effect"
import { useState } from "react"
import { ProvidedClients, type ClientCollection } from "schema/ClientCollection"
import type { Contact } from "schema/Contact"
import { parseTimeEntry } from "schema/lib/parseTimeEntry"
import { ProvidedProjects, type ProjectCollection } from "schema/ProjectCollection"
import type { TimeEntryId } from "schema/TimeEntry"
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

  const projectService = E.provideService(ProvidedProjects, projects)
  const clientService = E.provideService(ProvidedClients, clients)

  const parse = (input: string) =>
    parseTimeEntry({ contactId, date, input }).pipe(
      // rewrite some error messages
      E.mapError(error =>
        error._tag === "KeyNotFound" ?
          { ...error, message: `The client @${error.value} wasn't found.` }
        : error,
      ),
      projectService,
      clientService,
    )

  const addEntry = (content: string) =>
    $(
      E.gen(function* () {
        // process each line as a separate entry
        const lines = content.split("\n")
        const [errors, parsedEntries] = yield* E.partition(lines, input => parse(input))
        setErrors(errors)
        if (errors.length === 0) {
          for (const entry of parsedEntries) yield* timeEntries.add(entry)
          setFocus(entries.length + parsedEntries.length)
        }
      }),
    )

  const updateEntry = (id: TimeEntryId) => (input: string) =>
    $(
      E.gen(function* () {
        const updatedEntry = yield* parse(input).pipe(E.either)
        if (Either.isLeft(updatedEntry)) {
          setErrors([updatedEntry.left])
        } else {
          yield* timeEntries.update({ ...updatedEntry.right, id })
        }
      }),
    )

  const errorMessageId = `time-entry-error-${date.toString()}`
  return (
    <>
      {/* the day takes up the available vertical space, and acts as a container for proportionally setting the height of each entry */}
      <ul
        className="relative flex h-full flex-col gap-1 overflow-auto"
        style={{ containerName: "day", containerType: "size" }}
      >
        {/* existing entries */}
        {entries.map((entry, index) => {
          // the container height corresponds to either the greatest number of hours this week, or 8 hours, whichever is longer
          const day = Math.max(longestDay, 60 * 8)
          // set the height proportional the container height
          const height = Math.round((entry.duration / day) * 100) * 0.8 // leave space for the input
          return (
            <li
              key={entry.id}
              className=""
              style={{ minHeight: `max(${height}cqh,1em)` }}
              onDoubleClick={e => {
                setFocus(index)
                e.preventDefault()
              }}
            >
              {focus === index ?
                <TimeEntryInput
                  content={entry.input}
                  index={index}
                  isFocused={focus === index}
                  hasError={errors.length > 0}
                  errorMessageId={errorMessageId}
                  onFocus={setFocus}
                  onFocusNext={focusNext}
                  onFocusPrev={focusPrev}
                  onDestroy={() => {
                    $(timeEntries.destroy(entry.id))
                    setErrors([])
                  }}
                  onChange={updateEntry(entry.id)}
                />
              : <TimeEntryDisplay key={index} timeEntry={entry} self={self} />}
            </li>
          )
        })}
        <Popover open={errors.length > 0}>
          <PopoverAnchor asChild>
            {/* Input for new entry */}
            <li className="min-h-[2rem] grow">
              <TimeEntryInput
                key={entries.length} // this way we get a new instance after adding a done
                content=""
                index={entries.length}
                isFocused={focus === entries.length}
                hasError={errors.length > 0}
                errorMessageId={errorMessageId}
                onFocus={setFocus}
                onFocusNext={focusNext}
                onFocusPrev={focusPrev}
                onDestroy={() => setErrors([])}
                onChange={addEntry}
              />
            </li>
          </PopoverAnchor>
          {/* Error popover */}
          <PopoverContent asChild side="top">
            <div id={errorMessageId} className="flex flex-col gap-1 bg-danger p-2">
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

type Props = {
  date: LocalDate
  timeEntries: TimeEntryCollection
  projects: ProjectCollection
  clients: ClientCollection
  longestDay: number
  self: Contact
}
