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
    <>
      <div className="gap-2 sm:grid sm:grid-cols-3 lg:grid-cols-5">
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
                {byUser[contact.userId]?.map(({ id }) => (
                  <DoneDisplay key={id} doneId={id} className="py-1" />
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
      <Outlet />
      <Button asChild intent="primary" size="xs">
        <Link to="import">Import Dones</Link>
      </Button>
      <Button asChild intent="primary" size="xs">
        <Link to="generate">Generate Dones</Link>
      </Button>
    </>
  )
}
