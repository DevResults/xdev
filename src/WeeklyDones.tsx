import { LocalDate } from "@js-joda/core"
import { Avatar } from "./Avatar"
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
    <div className="flex border divide-x divide-x-gray-200">
      {Object.keys(byUser).map(userId => (
        <div className="block p-3 w-1/5" key={userId}>
          <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">
            <Avatar className="mr-2" userId={userId} />
            <span className="text-lg font-normal capitalize">{userId}</span>
          </h2>
          <ul>
            {byUser[userId].map(({ id, content }) => (
              <li key={id}>{content}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

interface WeeklyDoneProps {
  start: LocalDate
  end: LocalDate
}
