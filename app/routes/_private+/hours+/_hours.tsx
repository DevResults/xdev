import { Outlet } from "@remix-run/react"
import { useRedirect } from "hooks/useRedirect"

export const currentYear = new Date().getFullYear()

export default function HoursPage() {
  useRedirect({ from: "/hours", to: `/hours/${currentYear}` })
  return <Outlet />
}
