import type { LocalDate } from "@js-joda/core"
import { Popover, PopoverAnchor, PopoverArrow, PopoverContent } from "@ui/popover"
import { NO_OP } from "lib/constants"
import { cx } from "lib/cx"
import { $, E } from "lib/Effect"
import { Keys } from "lib/keys"
import { useEffect, useState, type ChangeEvent } from "react"
import { useHotkeys } from "react-hotkeys-hook"
import { ProvidedClients, type ClientCollection } from "schema/ClientCollection"
import type { Contact } from "schema/Contact"
import { parseTimeEntry } from "schema/lib/parseTimeEntry"
import { ProvidedProjects, type ProjectCollection } from "schema/ProjectCollection"
import type { TimeEntry } from "schema/TimeEntry"
import { Caret } from "textarea-caret-ts"
import {
  AutocompleteMenu,
  findAutocompleteQuery,
  getAutocompleteItems,
  type AutocompleteMode,
  type AutocompleteState,
} from "./AutocompleteMenu"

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
  const autocompleteModes: AutocompleteMode[] = [
    { type: "PROJECT", trigger: "#", collection: projects, property: "fullCode" },
    { type: "CLIENT", trigger: "@", collection: clients, property: "code" },
  ] as const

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

  // if the user is currently typing an autocomplete query, this will contain
  // the query and information about what to do with it
  const [autocompleteState, setAutocompleteState] = useState<AutocompleteState | undefined>()
  const autocompleteItems =
    autocompleteState ? getAutocompleteItems(autocompleteState, autocompleteModes) : []
  const [autocompletePosition, setAutocompletePosition] = useState({ x: 0, y: 0 })
  const autocompleteMenuId = `autocomplete-menu-${date.toString()}`

  // If the only autocomplete item is the current query, we've either typed out a valid
  // item by hand, or we just selected it. In either case, we should not show the autocomplete.
  const justAutocompleted =
    autocompleteState !== undefined &&
    autocompleteState.query.length > 0 &&
    autocompleteItems.length === 1 &&
    autocompleteItems[0] === autocompleteState.query

  // show the autocomplete if the user is typing a query and there are items to show
  const showAutocomplete =
    autocompleteState !== undefined && //
    isFocused &&
    !justAutocompleted

  // bind textarea to hotkeys
  const textareaRef = useHotkeys<HTMLTextAreaElement>(
    [enter, escape, up, down, left, right],
    (e, { keys = [] }) => {
      const key = keys.join("")
      if (!textareaRef.current) return
      const { value, selectionStart } = textareaRef.current

      if (key === escape) {
        setNewContent(content) // restore the original content
        setErrors([])
        onDiscard()
      } else if (!showAutocomplete) {
        // only handle arrow keys and enter if we're not in an autocomplete query
        if (key === up && selectionStart === 0) {
          onFocusPrev()
        } else if (key === down && selectionStart === value.length) {
          onFocusNext()
        } else if (key === enter) {
          e.preventDefault()
          commit(textareaRef.current.textContent ?? "")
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
    <Popover open={showError || showAutocomplete}>
      <PopoverAnchor asChild>
        {/* INPUT TEXTBOX */}
        <textarea
          ref={textareaRef}
          className={cx(
            "block h-full w-full resize-none overflow-hidden break-words rounded-md border p-2",
            "text-xs font-normal leading-tight",
          )}
          value={newContent}
          aria-invalid={showError}
          aria-errormessage={errorMessageId}
          role="combobox"
          aria-expanded={showAutocomplete}
          aria-controls={autocompleteMenuId}
          aria-haspopup="listbox"
          aria-autocomplete="list"
          onFocus={() => onFocus(index)}
          onBlur={e => {
            // interaction with the autocomplete causes the textarea to lose focus
            // we only want to commit when we actually leave the textarea
            if (!showAutocomplete) commit(e.target.value)
          }}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
            setErrors([]) // don't keep errors around of the user starts typing again
            setNewContent(e.target.value)
          }}
          onInput={e => {
            const textarea = e.target as HTMLTextAreaElement
            const { value, selectionStart } = textarea
            const query = findAutocompleteQuery(value, selectionStart, autocompleteModes)
            setAutocompleteState(query)
            if (query) {
              const { top, left, height } = Caret.getRelativePosition(textarea)
              const textareaRect = textarea.getBoundingClientRect()
              const x = left - textareaRect.width / 2
              const y = top - textareaRect.height + height
              setAutocompletePosition({ x, y })
            }
          }}
        />
      </PopoverAnchor>
      <PopoverContent
        asChild
        side={showError ? "top" : "bottom"}
        onOpenAutoFocus={e => e.preventDefault()}
      >
        {showError ?
          // ERROR MESSAGE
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
        : showAutocomplete ?
          // AUTOCOMPLETE MENU
          <div
            className="max-h-64 w-64 overflow-auto border bg-white text-xs shadow-md outline-none"
            style={{
              position: "absolute",
              zIndex: 1000,
              left: autocompletePosition.x,
              top: autocompletePosition.y,
            }}
          >
            {autocompleteItems.length > 0 ?
              <AutocompleteMenu
                id={autocompleteMenuId}
                items={autocompleteItems}
                onSelect={async value => {
                  const { start, end, trigger } = autocompleteState

                  // insert the selected value into the text
                  const before = newContent.slice(0, start)
                  const after = newContent.slice(end)
                  setNewContent(`${before}${trigger}${value} ${after}`)

                  // put the cursor in the right place
                  await nextFrame() // let DOM update
                  const textarea = textareaRef.current
                  if (textarea) {
                    const newPosition = start + trigger.length + value.length + 1
                    textarea.setSelectionRange(newPosition, newPosition)
                    textarea.focus()
                  }

                  // we're done autocompleting
                  setAutocompleteState(undefined)
                }}
              />
            : <>
                <div className="p-2">
                  No {autocompleteState.type.toLowerCase()}s found matching{" "}
                  <b>
                    {autocompleteState.trigger}
                    {autocompleteState.query}
                  </b>
                </div>
              </>
            }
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

// HELPERS

const nextFrame = async () =>
  new Promise(resolve => {
    requestAnimationFrame(resolve)
  })
