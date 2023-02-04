import { LocalDate } from "@js-joda/core"
import { DocumentId } from "automerge-repo"
import cx from "classnames"
import { useRef } from "react"
import TextareaAutosize from "react-textarea-autosize"

import type { DoneData } from "./types"

import { Done } from "./Done.js"
import { DoneStyles } from "./DoneStyles"
import { useDones } from "./hooks/useDones.js"
import { DAY_OF_MONTH, DAY_OF_WEEK, formatDate } from "./util/formatDate.js"

export const CalendarDay = ({ date, dones, onDestroyDone }: Props) => {
  const isToday = date.equals(LocalDate.now())
  const { add } = useDones()

  const newDoneInput = useRef<HTMLTextAreaElement>(null)
  return (
    <>
      <h2
        className={cx([
          // mobile: dark line to right, day & date horizontal
          "flex border-r border-r-black border-b ",
          // desktop: dark line below, day & date vertical
          "sm:flex-col sm:border-r-0  sm:border-b-black",
          // common
          "items-center text-center p-2 tracking-tight",
        ])}
      >
        <span className="block flex-1 text-xs font-normal uppercase p-1 text-gray-500">
          {formatDate(date, DAY_OF_WEEK)}
        </span>
        <span
          className={cx([
            "flex justify-center items-center text-xl font-semibold aspect-square rounded-full w-10 text-black-900",
            { "text-white bg-primary-500": isToday },
          ])}
        >
          {formatDate(date, DAY_OF_MONTH)}
        </span>
      </h2>
      <ul className="flex flex-col p-2 divide-y border-b">
        {dones.map(({ id }) => (
          <li key={id} className="relative group py-1">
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
        <li>
          {/* new done */}
          <DoneStyles className="focus-within:border-b py-1">
            <TextareaAutosize
              ref={newDoneInput}
              cacheMeasurements
              className="w-full resize-none focus:outline-none overflow-hidden "
              // autofocus on today's input
              autoFocus={isToday}
              // blur when the user presses enter
              onKeyDown={e => {
                if (e.key === "Enter") {
                  e.preventDefault()
                  e.currentTarget.blur()
                  newDoneInput.current?.focus()
                }
              }}
              // save on blur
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
          </DoneStyles>
        </li>
      </ul>
    </>
  )
}

interface Props {
  date: LocalDate
  dones: DoneData[]
  onDestroyDone: (id: DocumentId) => void
}
