import type { LocalDate } from "@js-joda/core"
import { Popover, PopoverAnchor, PopoverArrow, PopoverContent } from "@ui/popover"
import { NO_OP } from "lib/constants"
import { cx } from "lib/cx"
import { $, E } from "lib/Effect"
import { Keys } from "lib/keys"
import { useEffect, useState } from "react"
import { useHotkeys } from "react-hotkeys-hook"
import { ProvidedClients, type ClientCollection } from "schema/ClientCollection"
import type { Contact } from "schema/Contact"
import { parseTimeEntry } from "schema/lib/parseTimeEntry"
import { ProvidedProjects, type ProjectCollection } from "schema/ProjectCollection"
import type { TimeEntry } from "schema/TimeEntry"

const { enter, escape, up, down, left, right } = Keys

/**
 * Used to create a new time entry or edit an existing one. Used by DailyTimeEntries (for creating new entries)
 * and TimeEntryEditable (for editing existing ones).
 */
export const TimeEntryInput = ({
  content,
  index,
  isFocused = false,
  self,
  date,
  projects,
  clients,
  onFocus = NO_OP,
  onFocusNext = NO_OP,
  onFocusPrev = NO_OP,
  onDestroy = NO_OP,
  onCommit = NO_OP,
  onDiscard = NO_OP,
}: Props) => {
  // the content of the time entry while editing
  const [newContent, setNewContent] = useState(content)

  // errors detected on the input
  const [errors, setErrors] = useState<Error[]>([])

  useEffect(() => {
    if (isFocused) {
      // select the content when entering focus
      input.current?.select()
    }
  }, [isFocused])

  useEffect(() => {
    // update the input when the content of the time entry is modified from elsewhere
    setNewContent(content)
  }, [content])

  const errorMessageId = `time-entry-error-${date.toString()}`

  const contactId = self.id

  const parse = (input: string) =>
    parseTimeEntry({ contactId, date, input }).pipe(
      // rewrite some error messages
      E.mapError(error =>
        error._tag === "KeyNotFound" ?
          { ...error, message: `The client @${error.value} wasn't found.` }
        : error,
      ),
      E.provideService(ProvidedProjects, projects),
      E.provideService(ProvidedClients, clients),
    )

  const commit = (content: string) => {
    content = content.trim()
    if (content.length === 0) {
      // empty content means the entry should be removed
      onDestroy()
    } else {
      // process each line as a separate entry
      const lines = content.split("\n")
      const [errors, parsedEntries] = $(E.partition(lines, input => parse(input)))
      setErrors(errors)
      if (errors.length === 0) {
        for (const entry of parsedEntries) {
          onCommit(entry)
          onFocusNext()
        }
      }
    }
  }

  const input = useHotkeys<HTMLTextAreaElement>(
    [enter, escape, up, down, left, right],
    (e, { keys = [] }) => {
      const key = keys.join("")
      if (!input.current) return
      const { value, selectionStart } = input.current
      if (key === escape) {
        setNewContent(content) // restore the original content
        setErrors([])
        onDiscard()
      } else if (key === up && selectionStart === 0) {
        onFocusPrev()
      } else if (key === down && selectionStart === value.length) {
        onFocusNext()
      } else if (key === enter) {
        e.preventDefault()
        commit(input.current.textContent ?? "")
      }
    },
    { enableOnFormTags: true },
  )

  return (
    <Popover open={errors.length > 0}>
      <PopoverAnchor asChild>
        <textarea
          ref={input}
          className={cx(
            "block h-full w-full resize-none overflow-hidden break-words rounded-md border p-2",
            "text-xs font-normal leading-tight",
          )}
          value={newContent}
          aria-invalid={errors.length > 0}
          aria-errormessage={errorMessageId}
          onFocus={() => onFocus(index)}
          onBlur={e => commit(e.target.value)}
          onChange={e => setNewContent(e.target.value)}
        />
      </PopoverAnchor>
      {/* Error popover */}
      <PopoverContent asChild side="top" onOpenAutoFocus={e => e.preventDefault()}>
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
  )
}

export type Props = {
  content: string
  index: number
  self: Contact
  date: LocalDate
  projects: ProjectCollection
  clients: ClientCollection
  isFocused?: boolean
  onFocus?: (index: number) => void
  onFocusNext?: () => void
  onFocusPrev?: () => void
  onDestroy?: () => void
  onCommit?: (timeEntry: TimeEntry) => void
  onDiscard?: () => void
}
