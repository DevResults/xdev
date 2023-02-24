import { type DocumentId } from "automerge-repo"
import { useDocument } from "automerge-repo-react-hooks"
import { useEffect, useRef, useState } from "react"
import TextareaAutosize from "react-textarea-autosize"

import { useDones } from "../hooks"
import type { DoneData } from "../types"
import { Likes } from "./Likes"

export const DoneEditable = ({ documentId }: Props) => {
  const { destroy } = useDones()
  const [doneData, changeDoneData] = useDocument<DoneData>(documentId)

  const {
    id = "" as DocumentId, //
    content = "",
    likes = [],
  } = doneData ?? {}

  // editing mode
  const [editing, setEditing] = useState(false)

  // the content of the done while editing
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

  // now we can bail if necessary, because we've already set up all the hooks
  if (doneData === undefined) return null

  return (
    <p className="done-entry">
      {/* done content */}
      <TextareaAutosize
        ref={doneInput}
        className="w-full resize-none focus:outline-none overflow-hidden"
        value={newContent}
        onFocus={() => {
          setEditing(true)
        }}
        onBlur={e => {
          const newContent = e.target.value.trim()

          // if user has removed all the content of the done, delete it
          if (newContent.length === 0) {
            destroy(id)
          }
          // otherwise, update the content
          else {
            changeDoneData(t => {
              t.content = newContent
            })
          }

          setEditing(false)
        }}
        onChange={e => {
          setNewContent(e.target.value)
        }}
        onKeyDown={e => {
          if (e.key === "Escape") {
            // restore the original content
            setNewContent(content)
            setEditing(false)
          } else if (e.key === "Enter") {
            e.preventDefault()
            setEditing(false)
            // LATER: would be nice to focus on the next done
          }
        }}
      />
      {/* likes */}
      <Likes likes={likes} />
    </p>
  )
}

export type Props = {
  documentId: DocumentId
}
