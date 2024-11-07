import { useTeam } from "hooks/useTeam"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { useDones } from "hooks/useDones"
import { CalendarWeek } from "ui/CalendarWeek"
import { PageLayout } from "ui/layouts/PageLayout"
import { WeekNav } from "ui/WeekNav"

export default function MyWeek() {
  const { self } = useTeam()
  const { start, end } = useSelectedWeek()
  const {
    forDateRange, //
    add: onAddDone,
    update: onUpdateDone,
    destroy: onDestroyDone,
  } = useDones()
  const dones = forDateRange(start, end).filter(d => d.contactId === self.id)

  return (
    <PageLayout removePadding={true} nav={<WeekNav />}>
      <div className="h-full">
        <CalendarWeek {...{ start, dones, onAddDone, onUpdateDone, onDestroyDone, self }} />
      </div>
    </PageLayout>
  )
}
