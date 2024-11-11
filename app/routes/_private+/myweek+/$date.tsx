import { useTeam } from "hooks/useTeam"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { useDones } from "hooks/useDones"
import { MyWeek } from "ui/MyWeek"
import { PageLayout } from "ui/layouts/PageLayout"
import { WeekNav } from "ui/WeekNav"

export default function _MyWeek() {
  const { self } = useTeam()
  const { start, end } = useSelectedWeek()
  const {
    forDateRange, //
    add: onAddDone,
    update: onUpdateDone,
    destroy: onDestroyDone,
  } = useDones()
  const dones = forDateRange(start, end).filter(d => d.contactId === self?.id)

  return (
    <PageLayout removePadding={true} nav={<WeekNav />}>
      <div className="h-full">
        <MyWeek {...{ start, dones, onAddDone, onUpdateDone, onDestroyDone, self }} />
      </div>
    </PageLayout>
  )
}
