import { useRedirect } from "hooks/useRedirect"
import { Outlet } from "react-router-dom"
import { SecondaryNav } from "ui/SecondaryNav"
import { PageLayout } from "ui/layouts/PageLayout"

export default function Settings() {
  useRedirect({ from: "/settings", to: "/settings/profile" })
  return (
    <PageLayout
      nav={
        <SecondaryNav
          heading="Settings"
          items={[
            { to: "/settings/profile", label: "Profile" },
            { to: "/settings/devices", label: "Devices" },
          ]}
        />
      }
    >
      <Outlet />
    </PageLayout>
  )
}
