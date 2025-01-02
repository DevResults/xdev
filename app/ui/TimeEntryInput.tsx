import { cx } from "lib/cx"
import { Keys } from "lib/keys"
import { useEffect, useState } from "react"
import { useHotkeys } from "react-hotkeys-hook"
import TextareaAutosize from "react-textarea-autosize"

const { enter, escape, up, down, left, right } = Keys

/**
 * Used to create a new time entry or edit an existing one. Used by DailyTimeEntries (for creating new entries)
 * and TimeEntryEditable (for editing existing ones).
 */
export const TimeEntryInput = ({
  content,
  index,
  isFocused = false,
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
    // blur when leaving editing mode
    if (!editing) timeEntryInput.current?.blur()
  }, [editing])

  // update the input when the content of the time entry is modified from elsewhere
  useEffect(() => {
    setNewContent(content)
  }, [content])

  // focus the input when isFocused is true
  useEffect(() => {
    if (isFocused) timeEntryInput.current?.focus()
  }, [isFocused])

  const timeEntryInput = useHotkeys<HTMLTextAreaElement>(
    [enter, escape, up, down, left, right],
    (e, handler) => {
      if (!timeEntryInput.current) return
      const { value, selectionStart } = timeEntryInput.current

      const key = handler.keys?.join("")
      switch (key) {
        case escape: {
          // restore the original content
          setNewContent(content)
          setEditing(false)
          break
        }

        case enter: {
          e.preventDefault()
          setEditing(false)
          onFocusNext()
          break
        }

        case up: {
          if (selectionStart === 0) onFocusPrev()
          break
        }

        case down: {
          if (selectionStart === value.length) onFocusNext()
          break
        }

        default: {
          break
        }
      }
    },
    { enableOnFormTags: true },
  )

  return (
    <textarea
      ref={timeEntryInput}
      className={cx(
        "block h-full w-full resize-none overflow-hidden break-words rounded-md border p-2 text-sm font-normal leading-tight",
      )}
      value={newContent}
      onFocus={() => {
        onFocus(index)
        setEditing(true)
      }}
      onBlur={e => {
        const newContent = e.target.value.trim()

        // if user has removed all the content of the time entry, delete it
        if (newContent.length === 0) onDestroy()
        // otherwise, update the content
        else onChange(newContent)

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
  onFocus: (index: number) => void
  onFocusNext: () => void
  onFocusPrev: () => void
  onDestroy: () => void
  onChange: (content: string) => void
}
