import { useDatabase } from "hooks/useDatabase"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { useTeam } from "hooks/useTeam"
import { DoneEntry } from "schema/DoneEntry"
import { PageLayout } from "ui/layouts/PageLayout"
import { MyWeek } from "ui/MyWeek"
import { WeekNav } from "ui/WeekNav"
import { $ } from "lib/Effect"

export default function _MyWeek() {
  const { doneEntries } = useDatabase()
  const { start } = useSelectedWeek()
  const { self } = useTeam()
  const dones = $(doneEntries.findBy("week", start))

  return (
    <PageLayout removePadding={false} nav={<WeekNav />}>
      <div className="h-full">
        <MyWeek
          start={start}
          dones={dones}
          self={self}
          onAddDone={done => $(doneEntries.add(new DoneEntry(done)))}
          onUpdateDone={done => $(doneEntries.update(done))}
          onDestroyDone={id => $(doneEntries.destroy(id))}
        />
      </div>
    </PageLayout>
  )
}
