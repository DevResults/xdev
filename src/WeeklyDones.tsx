import { LocalDate } from "@js-joda/core"
import { Avatar } from "./Avatar"
import { DoneDisplay } from "./DoneDisplay"
import { useDones } from "./hooks/useDones"
import { DoneData } from "./types"

export function WeeklyDones({ start, end }: WeeklyDoneProps) {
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
        <div
          key={userId}
          className="block p-6 bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-100 dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700"
        >
          <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
            <Avatar className="mr-2" userId={userId} />
            <span className="text-lg font-normal capitalize">{userId}</span>
          </h2>
          <hr></hr>
          <div className="font-normal text-gray-700 dark:text-gray-400">
            <ul>
              {byUser[userId].map(({ id }) => (
                <DoneDisplay key={id} doneId={id} />
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  )
}

interface WeeklyDoneProps {
  start: LocalDate
  end: LocalDate
}
