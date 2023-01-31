import { LocalDate } from "@js-joda/core"
import "@js-joda/timezone"
import { DocumentId } from "automerge-repo"
import cx from "classnames"
import { useRef } from "react"
import TextareaAutosize from "react-textarea-autosize"

import { Done } from "./Done.js"
import { useDones } from "./hooks/useDones.js"
import { DoneData } from "./types.js"
import { DAY_OF_MONTH, DAY_OF_WEEK, formatDate } from "./util/formatDate.js"

interface CalendarDayProps {
  date: LocalDate
  dones: DoneData[]
  onDestroyDone: (id: DocumentId) => void
}

export const CalendarDay = ({
  date,
  dones,
  onDestroyDone,
}: CalendarDayProps) => {
  const { add } = useDones()

  const newDoneInput = useRef<HTMLTextAreaElement>(null)
  return (
    <div className="block flex-1">
      <h2 className="mb-2 p-2 tracking-tight text-gray-900 border-b border-gray-500">
        <span className="block text-xs font-normal uppercase">
          {formatDate(date, DAY_OF_WEEK)}
        </span>
        <span className="block text-3xl font-extrabold">
          {formatDate(date, DAY_OF_MONTH)}
        </span>
      </h2>
      <div className="p-2">
        <ul>
          {dones.map(({ id }) => (
            <li key={id} className="relative group">
              {/* editable done */}
              <Done documentId={id} onDestroy={onDestroyDone} />
              {/* delete button */}
              <button
                className={cx(
                  "opacity-5 group-hover:opacity-100 focus:opacity-100 ",
                  "absolute right-0 top-1",
                  "after:content-['⨉']",
                  "font-extrabold text-danger-500",
                  "cursor-pointer"
                )}
                onClick={e => onDestroyDone(id)}
              />
            </li>
          ))}
          <li className="">
            {/* new done */}
            <TextareaAutosize
              ref={newDoneInput}
              cacheMeasurements
              className="w-full p-1 resize-none focus:outline-none"
              autoFocus={true}
              // blur when the user presses enter
              onKeyDown={e => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  e.currentTarget.blur()
                  newDoneInput.current?.focus()
                }
              }}
              onBlur={e => {
                e.preventDefault()
                const newDoneText = e.target.value.trim()
                // don't create empty dones
                if (newDoneText.length === 0) return
                add(newDoneText, date)
                // clear input
                setTimeout(() => {
                  e.target.value = ""
                }, 1)
              }}
            />
          </li>
        </ul>
      </div>
    </div>
  )
}
