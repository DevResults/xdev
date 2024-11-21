import { Link, Outlet } from "@remix-run/react"
import { Button } from "@ui/button"
import { useDones } from "hooks/useDones"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { useTeam } from "hooks/useTeam"
import { PageLayout } from "ui/layouts/PageLayout"
import { TeamDones } from "ui/TeamDones"
import { WeekNav } from "ui/WeekNav"

export default function Dones() {
  const { start, end } = useSelectedWeek()
  const { forDateRange, update } = useDones()
  const { self, contacts } = useTeam()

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
          dones={forDateRange(start, end)}
          contacts={Object.values(contacts)}
          self={self}
          updateLikes={(id, likes) => update({ id, likes })}
        />
        <Outlet />
      </div>
    </PageLayout>
  )
}
