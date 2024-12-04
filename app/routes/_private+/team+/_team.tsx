import { useRedirect } from "hooks/useRedirect"
import { Outlet } from "react-router-dom"
import { SecondaryNav } from "ui/SecondaryNav"
import { PageLayout } from "ui/layouts/PageLayout"

export default function Team() {
  return (
    <PageLayout
      nav={
        <SecondaryNav
          heading="Team"
          items={[
            { to: `members`, label: "Members" },
            { to: `clients`, label: "Clients" },
            { to: `projects`, label: "Projects" },
          ]}
          parent="team"
        />
      }
    >
      <Outlet />
    </PageLayout>
  )
}
