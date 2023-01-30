import { DocumentId } from "automerge-repo"
import { useDocument, useRepo } from "automerge-repo-react-hooks"
import cx from "classnames"
import { useEffect, useRef, useState } from "react"
import { Likes } from "./Likes.js"
import { DoneData } from "./types.js"

export const Done = ({ documentId, onDestroy }: DoneProps) => {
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
  const contentInput = useRef<HTMLInputElement>(null)

  // handle entering and exiting edit mode
  useEffect(() => {
    if (!contentInput.current) return

    // select all content in the input when going into editing mode
    if (editing) contentInput.current.select()

    // blur when leaving editing mode
    if (!editing) contentInput.current.blur()
  }, [editing])

  // update the input when the content of the done is modified from elsewhere
  useEffect(() => {
    setNewContent(content)
  }, [content])

  // now we can bail, because we've already set up all the hooks
  if (!done) return null

  // TODO we're going to have to use a noun other than "done" — it's confusing & misleading, case in point the line above
  // ideas:
  // - post
  // - note
  // - item
  // - entry
  // - memo
  // - message
  // - comment

  return (
    <li className="py-1 leading-none group">
      <div className="flex items-center">
        {/* done content */}
        <input
          className="flex-1 p-1"
          ref={contentInput}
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
              setEditing(false)
            }
          }}
        />

        {/* delete button */}
        <button
          className={cx(
            "p-1",
            "opacity-5 group-hover:opacity-100 focus:opacity-100 ",
            "transition-opacity duration-300",
            "after:content-['⨉']",
            "font-extrabold text-danger-500"
          )}
          style={{ cursor: "pointer" }}
          onClick={e => onDestroy(id)}
        />
      </div>
      <Likes likes={likes} />
    </li>
  )
}

export interface DoneProps {
  documentId: DocumentId
  onDestroy: (id: DocumentId) => void
}
