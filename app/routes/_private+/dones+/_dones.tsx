import { useRedirect } from "hooks/useRedirect"
import { SecondaryNav } from "ui/SecondaryNav"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { WeekNav } from "./ui/WeekNav"

export default function Dones() {
  useRedirect({ from: "/dones", to: "/dones/me" })
  const start = useSelectedWeek().start.toString()
  return (
    <>
      {/* top navigation */}
      <SecondaryNav
        heading="Dones"
        items={[
          { to: `/dones/me/${start}`, label: "Me" },
          { to: `/dones/team/${start}`, label: "Team" },
        ]}
      />

      {/* week navigation */}
      <div className="px-2">
        <WeekNav />
      </div>
      <div className="grow px-2">
        <Outlet />
      </div>
    </>
  )
}
