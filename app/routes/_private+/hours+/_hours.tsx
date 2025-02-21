import { Outlet } from "@remix-run/react"
import { useRedirect } from "hooks/useRedirect"
import { getCurrentYear } from "lib/getCurrentYear"

export default function HoursLayout() {
  useRedirect({ from: "/hours", to: `/hours/${getCurrentYear()}` })
  return <Outlet />
}
