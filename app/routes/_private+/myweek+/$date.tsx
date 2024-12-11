import { useDatabase } from "hooks/useDatabase"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { useTeam } from "hooks/useTeam"
import { DoneEntry } from "schema/DoneEntry"
import { PageLayout } from "ui/layouts/PageLayout"
import { MyWeek } from "ui/MyWeek"
import { WeekNav } from "ui/WeekNav"
import { $ } from "lib/Effect"
import { Checkbox } from "@ui/checkbox"
import { useState } from "react"

export default function MyWeekByDate() {
  const { doneEntries } = useDatabase()
  const { start } = useSelectedWeek()
  const { self } = useTeam()
  const [showWeekends, setShowWeekends] = useState(false)

  const dones = $(doneEntries.findBy("week", start)).filter(done => done.contactId === self.id)

  return (
    <PageLayout
      removePadding={false}
      nav={
        <div className="flex items-center">
          <div className="flex-grow">
            <WeekNav />
          </div>

          {/* show weekends checkbox */}
          <div className="flex items-center space-x-1">
            <Checkbox id="ShowWeekends" onCheckedChange={e => setShowWeekends(e === true)} />
            <div className="grid gap-1.5 leading-none">
              <label
                htmlFor="ShowWeekends"
                className="text-xs leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Show weekends
              </label>
            </div>
          </div>
        </div>
      }
    >
      <div className="h-full">
        <MyWeek
          start={start}
          showWeekends={showWeekends}
          doneEntries={dones}
          self={self}
          onAddDone={done => $(doneEntries.add(new DoneEntry(done)))}
          onUpdateDone={done => $(doneEntries.update(done))}
          onDestroyDone={id => $(doneEntries.destroy(id))}
        />
      </div>
    </PageLayout>
  )
}
