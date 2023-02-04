import { DocumentId } from "automerge-repo"
import { useDocument } from "automerge-repo-react-hooks"
import { useEffect, useRef, useState } from "react"
import TextareaAutosize from "react-textarea-autosize"
import { DoneStyles } from "./DoneStyles"

import type { DoneData } from "./types"

export const Done = ({ documentId, onDestroy }: Props) => {
  const [done, changeDone] = useDocument<DoneData>(documentId)

  const {
    id = "" as DocumentId, //
    content = "",
    likes = [],
  } = done ?? {}

  // editing mode
  const [editing, setEditing] = useState(false)

  // the content of the done when editing
  const [newContent, setNewContent] = useState(content)

  // the input element for editing the done content
  const doneInput = useRef<HTMLTextAreaElement>(null)

  // handle entering and exiting edit mode
  useEffect(() => {
    if (!doneInput.current) return
    // blur when leaving editing mode
    if (!editing) {
      doneInput.current.blur()
    }
  }, [editing])

  // update the input when the content of the done is modified from elsewhere
  useEffect(() => {
    setNewContent(content)
  }, [content])

  // now we can bail, because we've already set up all the hooks
  if (!done) return null

  // TODO we're going to have to use a noun other than "done" — it's confusing & misleading,
  // case in point the line above. Ideas:
  // - post
  // - note
  // - item
  // - entry
  // - memo
  // - message
  // - comment

  return (
    <>
      {/* done content */}
      <DoneStyles>
        <TextareaAutosize
          ref={doneInput}
          className="w-full resize-none focus:outline-none overflow-hidden"
          value={newContent}
          onFocus={e => setEditing(true)}
          onBlur={e => {
            const newContent = e.target.value.trim()

            // if user has removed all the content of the done, delete it
            if (newContent.length === 0) {
              onDestroy(id)
            }
            // otherwise, update the content
            else {
              changeDone(t => {
                t.content = newContent
              })
            }

            setEditing(false)
          }}
          onChange={e => setNewContent(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Escape") {
              // restore the original content
              setNewContent(content)
              setEditing(false)
            } else if (e.key === "Enter") {
              e.preventDefault()
              setEditing(false)
              // TODO: would be nice to focus on the next done
            }
          }}
        />
      </DoneStyles>
    </>
  )
}

export interface Props {
  documentId: DocumentId
  onDestroy: (id: DocumentId) => void
}
