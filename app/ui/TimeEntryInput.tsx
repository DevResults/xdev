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
import { AutocompleteTextarea } from "./AutocompleteTextarea"

const { enter, escape, up, down, left, right } = Keys

/**
 * Used to create a new time entry or edit an existing one. Used by DailyTimeEntries (for creating new entries)
 * and TimeEntryEditable (for editing existing ones).
 */
export const TimeEntryInput = ({
  content,
  index,
  isFocused = false,
  self: { id: contactId },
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
  // the content of the entry while editing
  const [newContent, setNewContent] = useState(content)

  // errors detected in the input
  const [errors, setErrors] = useState<Error[]>([])
  const showError = errors.length > 0
  const errorMessageId = `time-entry-error-${date.toString()}`

  useEffect(() => {
    // select the content when entering focus
    if (isFocused) textareaRef.current?.select()
  }, [isFocused])

  useEffect(() => {
    // update the input when the content of the time entry is modified from elsewhere
    setNewContent(content)
  }, [content])

  const [autocompleteOpen, setAutocompleteOpen] = useState(false)

  // bind textarea to hotkeys
  const textareaRef = useHotkeys<HTMLTextAreaElement>(
    [enter, escape, up, down, left, right],
    (e, { keys = [] }) => {
      const key = keys.join("")
      if (!textareaRef.current) return
      const textarea = textareaRef.current
      const { value, selectionStart } = textarea

      if (key === escape) {
        setNewContent(content) // restore the original content
        setErrors([])
        onDiscard()
        // yield a tick to let the content be restored and then blur
        setTimeout(() => textarea.blur(), 1)
      } else if (key === enter) {
        e.preventDefault()
        commit(textareaRef.current.textContent ?? "")
      } else if (!autocompleteOpen) {
        // only handle arrow keys if we're not in an autocomplete query
        if (key === up && selectionStart === 0) {
          onFocusPrev()
        } else if (key === down && selectionStart === value.length) {
          onFocusNext()
        }
      }
    },
    { enableOnFormTags: true },
  )

  /**
   * Given an input string, attempts to parse it into a time entry.
   * Returns an effect.
   */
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

  /**
   * Given a (potentially multiline) input string, attempts to parse into one or more time entries.
   * Records any errors in states, and if there are none commits the entries. If the input is empty,
   * the entry is destroyed.
   */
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

  return (
    <Popover open={showError}>
      <PopoverAnchor asChild>
        {/* INPUT TEXTAREA */}
        <AutocompleteTextarea
          ref={textareaRef}
          className={cx(
            "block h-full w-full resize-none overflow-hidden break-words rounded-md border p-2  outline-none",
            " text-xs font-normal leading-tight",
            "focus:border-2 focus:border-primary-600",
            showError && "border-danger",
          )}
          value={newContent}
          modes={
            [
              { type: "PROJECT", trigger: "#", collection: projects, property: "fullCode" },
              { type: "CLIENT", trigger: "@", collection: clients, property: "code" },
            ] as const
          }
          aria-invalid={showError}
          aria-errormessage={errorMessageId}
          onFocus={() => onFocus(index)}
          onBlur={e => {
            commit(e.target.value)
          }}
          onChange={(value: string) => {
            setErrors([]) // don't keep errors around of the user starts typing again
            setNewContent(value)
          }}
          onOpen={() => setAutocompleteOpen(true)}
          onClose={() => setAutocompleteOpen(false)}
        />
      </PopoverAnchor>
      <PopoverContent
        asChild
        side={showError ? "top" : "bottom"}
        onOpenAutoFocus={e => e.preventDefault()}
      >
        {/* ERRORS */}
        {showError ?
          <div
            id={errorMessageId}
            className="flex flex-col gap-1 rounded-md bg-danger p-2 shadow-md outline-none"
            style={{ width: "var(--radix-popover-trigger-width)" }}
          >
            <PopoverArrow className="-mt-px h-3 w-4 fill-danger" />
            {errors.map((error, i) => (
              <div key={i} className="flex flex-row gap-1 leading-tight text-white">
                <span className="text-sm">
                  <IconExclamationCircleFilled className="text-white" />
                </span>
                <span className="text-sm">{error.message}</span>
              </div>
            ))}
          </div>
        : null}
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
