import { cx } from "lib/cx"
import { Keys } from "lib/keys"
import { useEffect, useState } from "react"
import { useHotkeys } from "react-hotkeys-hook"

const { enter, tab, escape, up, down, left, right } = Keys

/**
 * Used to create a new time entry or edit an existing one. Used by DailyTimeEntries (for creating new entries)
 * and TimeEntryEditable (for editing existing ones).
 */
export const TimeEntryInput = ({
  content,
  index,
  isFocused = false,
  hasError,
  errorMessageId,
  onFocus,
  onFocusNext,
  onFocusPrev,
  onDestroy,
  onChange,
}: Props) => {
  // editing mode
  const [editing, setEditing] = useState(false)

  // the content of the time entry while editing
  const [newContent, setNewContent] = useState(content)

  // handle entering and exiting edit mode
  useEffect(() => {
    if (editing) {
      // select the content when entering editing mode
      inputWithHotkeys.current?.select()
    } else {
      // blur when leaving editing mode
      inputWithHotkeys.current?.blur()
    }
  }, [editing])

  // update the input when the content of the time entry is modified from elsewhere
  useEffect(() => {
    setNewContent(content)
  }, [content])

  // focus the input when isFocused is true
  useEffect(() => {
    if (isFocused) inputWithHotkeys.current?.focus()
  }, [isFocused])

  const inputWithHotkeys = useHotkeys<HTMLTextAreaElement>(
    [enter, escape, up, down, left, right, tab],
    (e, handler) => {
      if (!inputWithHotkeys.current) return
      const { value, selectionStart } = inputWithHotkeys.current
      const key = handler.keys?.join("")
      if (key === escape) {
        setNewContent(content) // restore the original content
        setEditing(false)
      } else if (key === enter || key === tab) {
        // save the content when leaving editing mode
        if (!inputWithHotkeys.current) return

        const newContent = inputWithHotkeys.current.textContent?.trim() ?? ""

        // if user has removed all the content of the time entry, delete it
        if (newContent.length === 0) onDestroy()
        // otherwise, update the content
        else onChange(newContent)

        onFocusNext()
      } else if (key === up && selectionStart === 0) {
        onFocusPrev()
      } else if (key === down && selectionStart === value.length) {
        onFocusNext()
      }
    },
    { enableOnFormTags: true },
  )

  return (
    <textarea
      ref={inputWithHotkeys}
      className={cx(
        "block h-full w-full resize-none overflow-hidden break-words rounded-md border p-2",
        "text-sm font-normal leading-tight",
      )}
      value={newContent}
      aria-invalid={hasError}
      aria-errormessage={errorMessageId}
      onFocus={() => {
        onFocus(index)
        setEditing(true)
      }}
      onBlur={() => {
        setEditing(false)
      }}
      onChange={e => {
        setNewContent(e.target.value)
      }}
    />
  )
}

export type Props = {
  content: string
  index: number
  isFocused?: boolean
  hasError: boolean
  errorMessageId: string
  onFocus: (index: number) => void
  onFocusNext: () => void
  onFocusPrev: () => void
  onDestroy: () => void
  onChange: (content: string) => void
}
