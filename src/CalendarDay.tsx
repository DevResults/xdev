import { LocalDate } from "@js-joda/core"
import "@js-joda/timezone"
import { DocumentId } from "automerge-repo"
import cx from "classnames"
import { useRef } from "react"

import { Done } from "./Done"
import { useDones } from "./hooks/useDones"
import { DoneData } from "./types"
import { DAY_OF_MONTH, DAY_OF_WEEK, formatDate } from "./util/formatDate"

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
  const newDoneInput = useRef<HTMLInputElement>(null)

  const { add } = useDones()

  return (
    <div
      className={cx(
        "block flex-1 p-6",
        "bg-white border border-gray-200 rounded-lg shadow ",
        "hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
      )}
    >
      <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        <span className="text-sm font-normal uppercase">
          {formatDate(date, DAY_OF_WEEK)}
        </span>
        <br />
        {formatDate(date, DAY_OF_MONTH)}
      </h2>
      <div className="font-normal text-gray-700 dark:text-gray-400">
        <ul>
          {dones.map(({ id }) => (
            <Done key={id} documentId={id} onDestroy={onDestroyDone} />
          ))}
        </ul>
      </div>

      {/* new done */}
      <form
        onSubmit={e => {
          e.preventDefault()
          if (!newDoneInput.current) return
          const newDoneText = newDoneInput.current.value.trim()
          // don't create empty dones
          if (newDoneText.length === 0) return
          add(newDoneText, date)
          // clear input
          newDoneInput.current.value = ""
        }}
      >
        <input
          className="w-full p-3 rounded-md"
          placeholder="What does your team need to know?"
          ref={newDoneInput}
          autoFocus={true}
        />
      </form>
    </div>
  )
}
