import { LocalDate } from "@js-joda/core"
import { DAY_OF_MONTH, DAY_OF_WEEK, formatDate } from "./util/formatDate"

export const DayOfMonth = ({ date }: DayOfMonthProps) => {
  const isToday = date.equals(LocalDate.now())
  return (
    <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
      <span
        className={
          isToday
            ? "text-sm text-blue-700 font-normal uppercase"
            : "text-sm font-normal uppercase"
        }
      >
        {formatDate(date, DAY_OF_WEEK)}
      </span>
      <br />
      {isToday ? (
        <div className="inline-block rounded-full border border-transparent h-9 w-9 flex items-center justify-center bg-primary-600 text-white">
          {formatDate(date, DAY_OF_MONTH)}
        </div>
      ) : (
        <div>{formatDate(date, DAY_OF_MONTH)}</div>
      )}
    </h2>
  )
}

interface DayOfMonthProps {
  date: LocalDate
}
