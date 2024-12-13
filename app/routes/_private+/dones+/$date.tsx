import { Link, Outlet } from "@remix-run/react"
import { Button } from "@ui/button"
import { useDatabase } from "hooks/useDatabase"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { useTeam } from "hooks/useTeam"
import { $ } from "lib/Effect"
import { PageLayout } from "ui/layouts/PageLayout"
import { TeamDones } from "ui/TeamDones"
import { WeekNav } from "ui/WeekNav"

export default function Dones() {
  const { doneEntries } = useDatabase()
  const { start } = useSelectedWeek()
  const { self, contacts } = useTeam()

  const dones = $(doneEntries.findBy("week", start))

  return (
    <PageLayout removePadding={true} nav={<WeekNav />}>
      <div className="flex flex-col gap-2 p-4">
        <div className="flex flex-row items-center gap-2">
          <h2 className="flex-1"></h2>
          <div className="absolute right-0 top-0 flex gap-2 p-3">
            <Button asChild intent="neutral" size="xs">
              <Link to="import">Import</Link>
            </Button>
            <Button asChild intent="neutral" size="xs">
              <Link to="generate">Generate</Link>
            </Button>
          </div>
        </div>
        <TeamDones
          dones={dones}
          contacts={Object.values(contacts)}
          self={self}
          updateLikes={(id, likes) => $(doneEntries.update({ id, likes }))}
        />
        <Outlet />
      </div>
    </PageLayout>
  )
}
