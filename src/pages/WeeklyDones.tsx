import { useSelector } from "react-redux"

import { DoneData } from "../types"
import { USERS } from "../users"

import { Avatar } from "../components/Avatar.js"
import { DoneDisplay } from "../components/DoneDisplay.js"
import { useDones } from "../hooks/useDones.js"
import { selectWeek } from "../store/selectors.js"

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
    <div className="sm:grid sm:grid-cols-3 lg:grid-cols-5">
      {USERS.map(({ userId }) => (
        <div className="block p-3 w-full" key={userId}>
          {/* user's avatar & photo */}
          <h2 className="mb-2 pb-2 text-2xl font-bold tracking-tight text-gray-900 border-b border-b-black">
            <Avatar className="mr-2" userId={userId} />
            <span className="text-lg font-normal capitalize">{userId}</span>
          </h2>
          {/* user's dones */}
          <ul className="flex flex-col font-normal text-gray-700 dark:text-gray-400 divide-y">
            {byUser[userId]?.map(({ id }) => (
              <DoneDisplay key={id} doneId={id} className="py-1" />
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
