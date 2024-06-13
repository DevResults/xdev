import { useRedirect } from "hooks/useRedirect"
import { Outlet } from "react-router-dom"
import { SecondaryNav } from "ui/SecondaryNav"
import { PageLayout } from "ui/layouts/PageLayout"

export default function Team() {
  useRedirect({ from: "/team", to: "/team/members" })
  return (
    <PageLayout
      nav={
        <SecondaryNav
          heading="Team"
          items={[
            { to: `/team/members`, label: "Members" },
            { to: `/team/clients`, label: "Clients" },
            { to: `/team/projects`, label: "Projects" },
          ]}
        />
      }
    >
      <Outlet />
    </PageLayout>
  )
}
