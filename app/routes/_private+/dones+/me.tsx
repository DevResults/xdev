import { Outlet } from "@remix-run/react"
import { useRedirect } from "hooks/useRedirect"
import { getSunday } from "lib/getSunday"

const currentWeek = getSunday().toString()

export default function Me() {
  useRedirect({ from: "/dones/me", to: `/dones/me/${currentWeek}` })
  return <Outlet />
}
