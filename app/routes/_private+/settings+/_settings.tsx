import { useRedirect } from "hooks/useRedirect"
import { Outlet } from "react-router-dom"
import { SecondaryNav } from "ui/SecondaryNav"
import { PageLayout } from "ui/layouts/PageLayout"

export default function Settings() {
  return (
    <PageLayout
      nav={
        <SecondaryNav
          heading="Settings"
          items={[
            { to: "profile", label: "Profile" },
            { to: "devices", label: "Devices" },
          ]}
          parent="settings"
        />
      }
    >
      <Outlet />
    </PageLayout>
  )
}
