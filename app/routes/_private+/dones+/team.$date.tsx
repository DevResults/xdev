import { Link, Outlet } from "@remix-run/react"
import { Button } from "@ui/button"
import { useLiveQuery } from "dexie-react-hooks"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { useTeam } from "hooks/useTeam"
import { type DoneData } from "types/types"
import { Avatar } from "ui/Avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@ui/card"
import { useDones } from "./hooks/useDones"
import { DoneDisplay } from "./ui/DoneDisplay"

export default function TeamDones() {
  const { start, end } = useSelectedWeek()

  const { forDateRange } = useDones()

  const dones = useLiveQuery(forDateRange(start, end), [start, end], []) as DoneData[]

  const { contacts } = useTeam()

  const byUser = dones.reduce<Record<string, DoneData[]>>((userDones, doneData) => {
    if (userDones[doneData.userId]) userDones[doneData.userId].push(doneData)
    else userDones[doneData.userId] = [doneData]
    return userDones
  }, {})

  return (
    <div className="flex flex-col gap-2 p-4">
      <div className="flex flex-row items-center gap-2">
        <h2 className="flex-1"></h2>
        <div className="absolute right-0 top-0 flex gap-2 p-3">
          {/* TODO hide these buttons after launch */}
          <Button asChild intent="neutral" size="xs">
            <Link to="import">Import</Link>
          </Button>
          <Button asChild intent="neutral" size="xs">
            <Link to="generate">Generate</Link>
          </Button>
        </div>
      </div>

      <div className="flex grow flex-col gap-2 sm:grid sm:grid-cols-3 lg:grid-cols-5">
        {contacts.map(contact => (
          <Card key={contact.userId}>
            <CardHeader>
              {/* user's avatar & photo */}
              <CardTitle className="flex flex-row items-center ">
                <Avatar size="sm" className="mr-2" contact={contact} />
                <span>{contact.firstName}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {/* user's dones */}
              <ul className="flex flex-col divide-y font-normal text-neutral-700 ">
                {byUser[contact.userId]?.map(done => (
                  <DoneDisplay key={done.id} done={done} className="py-1" />
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
      <Outlet />
    </div>
  )
}
