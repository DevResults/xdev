import { Outlet } from "@remix-run/react"
import { useRedirect } from "hooks/useRedirect"
import { getSunday } from "lib/getSunday"

const currentWeek = getSunday().toString()

export default function Team() {
  useRedirect({ from: "/dones/team", to: `/dones/team/${currentWeek}` })
  return <Outlet />
}
