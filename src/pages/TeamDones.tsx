import { useSelector } from "react-redux"

import { DoneData } from "../types"
import { USERS } from "../users"

import { Avatar, DoneDisplay } from "../components"
import { useDonesSlow } from "../hooks"
import { selectWeek } from "../store"

export function WeeklyDones() {
  const { forDateRange } = useDonesSlow()

  const { start, end } = useSelector(selectWeek)

  const dones = forDateRange(start, end)

  const byUser = dones.reduce((userDones, doneData) => {
    if (userDones[doneData.userId]) userDones[doneData.userId].push(doneData)
    else userDones[doneData.userId] = [doneData]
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
