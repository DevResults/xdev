import { useRedirect } from "hooks/useRedirect"
import { Outlet } from "react-router-dom"
import { SecondaryNav } from "ui/SecondaryNav"

export default function Dones() {
  useRedirect({ from: "/team", to: "/team/members" })
  return (
    <>
      <div className="px-2">
        <SecondaryNav
          heading="Team"
          items={[
            { to: `/team/members`, label: "Members" },
            { to: `/team/clients`, label: "Clients" },
            { to: `/team/projects`, label: "Projects" },
          ]}
        />
      </div>
      <div className="grow px-2">
        <Outlet />
      </div>
    </>
  )
}
