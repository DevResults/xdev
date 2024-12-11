import { Link, Outlet } from "@remix-run/react"
import { Button } from "@ui/button"
import { useDatabase } from "hooks/useDatabase"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { useTeam } from "hooks/useTeam"
import { $ } from "lib/Effect"
import { PageLayout } from "ui/layouts/PageLayout"
import { TeamDones } from "ui/TeamDones"
import { WeekNav } from "ui/WeekNav"

export default function TeamDonesByDate() {
  const { doneEntries } = useDatabase()
  const { start } = useSelectedWeek()
  const { self, contacts } = useTeam()

  const dones = $(doneEntries.findBy("week", start))

  return (
    <PageLayout removePadding={true} nav={<WeekNav />}>
      <div className="flex flex-col gap-2 p-4">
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
