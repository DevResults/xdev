import { useDatabase } from "hooks/useDatabase"
import { useRedirect } from "hooks/useRedirect"
import { useSelectedYear } from "hooks/useSelectedYear"
import { useTeam } from "hooks/useTeam"
import { PageLayout } from "ui/layouts/PageLayout"
import { YearNav } from "ui/YearNav"
import { currentYear } from "./_hours"

export default function HoursByYearPage() {
  const { timeEntries } = useDatabase()

  const { self } = useTeam()

  const year = useSelectedYear()

  useRedirect({ from: "/hours", to: `/hours/${currentYear}`, condition: year > currentYear })

  return (
    <PageLayout
      removePadding={false}
      nav={
        <div className="flex h-full flex-row items-center gap-4">
          <h1 className="grow">Hours</h1>
          <YearNav />
        </div>
      }
    >
      <div className="h-full">Hours report todo for {year}</div>
    </PageLayout>
  )
}
