import { useRedirect } from "hooks/useRedirect"
import { Outlet } from "react-router-dom"
import { WeekNav } from "./ui/WeekNav"

export default function Dones() {
  useRedirect({ from: "/dones", to: "/dones/me" })
  return (
    <>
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
