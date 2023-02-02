import { useSelector } from "react-redux"

import { DoneData } from "./types"
import { USERS } from "./users"

import { Avatar } from "./Avatar.js"
import { DoneDisplay } from "./DoneDisplay.js"
import { useDones } from "./hooks/useDones.js"
import { selectWeek } from "./store/selectors.js"

export function WeeklyDones() {
  const { forDateRange } = useDones()

  const { start, end } = useSelector(selectWeek)

  const dones = forDateRange(start, end)

  const byUser = dones.reduce((userDones, done) => {
    if (userDones[done.userId]) userDones[done.userId].push(done)
    else userDones[done.userId] = [done]
    return userDones
  }, {} as Record<string, DoneData[]>)

  return (
    <div className="flex border divide-x divide-x-gray-200">
      {USERS.map(({ userId }) => (
        <div className="block p-3 w-1/5" key={userId}>
          <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
            <Avatar className="mr-2" userId={userId} />
            <span className="text-lg font-normal capitalize">{userId}</span>
          </h2>
          <hr></hr>
          <div className="font-normal text-gray-700 dark:text-gray-400">
            <ul>
              {byUser[userId]?.map(({ id }) => (
                <DoneDisplay key={id} doneId={id} />
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  )
}
