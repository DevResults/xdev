import { LocalDate } from "@js-joda/core"
import "@js-joda/timezone"

import { DoneData } from "./types"
import { formatDate } from "./util/formatDate"

interface CalendarDayProps {
  date: LocalDate
  dones: DoneData[]
}

export const CalendarDay = ({ date, dones }: CalendarDayProps) => {
  return (
    <div className="block p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
      <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        {/* day of week */}
        <span className="text-sm font-normal uppercase">
          {formatDate(date, "eee")}
        </span>
        <br />
        {/* day of month */}
        {formatDate(date, "d")}
      </h2>
      <div className="font-normal text-gray-700 dark:text-gray-400">
        <ul>
          {dones.map(({ id, content }) => (
            <li key={id}>
              <p>{content}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
