import { Checkbox } from "@ui/checkbox"
import { useDatabase } from "hooks/useDatabase"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { useTeam } from "hooks/useTeam"
import { useState } from "react"
import { PageLayout } from "ui/layouts/PageLayout"
import { MyWeek } from "ui/MyWeek"
import { WeekNav } from "ui/WeekNav"

export default function MyWeekByDate() {
  const { doneEntries, timeEntries, projects, clients } = useDatabase()
  const { start } = useSelectedWeek()
  const { self } = useTeam()
  const [showWeekends, setShowWeekends] = useState(false)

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
        <MyWeek {...{ start, showWeekends, doneEntries, timeEntries, projects, clients, self }} />
      </div>
    </PageLayout>
  )
}
