import { useRedirect } from "hooks/useRedirect"
import { Outlet } from "react-router-dom"
import { PageLayout } from "ui/layouts/PageLayout"
import { WeekNav } from "./ui/WeekNav"

export default function Dones() {
  useRedirect({ from: "/dones", to: "/dones/me" })
  return (
    <PageLayout removePadding={true} nav={<WeekNav />}>
      <Outlet />
    </PageLayout>
  )
}
