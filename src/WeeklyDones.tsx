import { useDones } from "./hooks/useDones"
import { DoneData } from "./types"
import { LocalDate } from "@js-joda/core"
import { getSunday } from "./util/getSunday"

export function WeeklyDones({}: WeeklyDoneProps) {
  const start = getSunday()
  const end = start.plusDays(6)
  const { forDateRange } = useDones()
  const dones = forDateRange(start, end)

  const byUser = dones.reduce((userDones, done) => {
    if (userDones[done.userId]) userDones[done.userId].push(done)
    else userDones[done.userId] = [done]
    return userDones
  }, {} as Record<string, DoneData[]>)

  return (
    <div className="flex flex-row">
      {Object.keys(byUser).map(userId => (
        <div className="block p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700">
          <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            <span className="text-sm font-normal uppercase">{userId}</span>
          </h2>
          <hr></hr>
          <div className="font-normal text-gray-700 dark:text-gray-400">
            <ul>
              {byUser[userId].map(({ id, content }) => (
                <li key={id}>{content}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  )
}

interface WeeklyDoneProps {}
