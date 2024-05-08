import { useTeam } from "hooks/useTeam"
import { Outlet } from "react-router-dom"
import { SecondaryNav } from "ui/SecondaryNav"
import { Members } from "./ui/Members"

export default function Team() {
  const { contacts, self } = useTeam()
  return (
    <div>
      <SecondaryNav heading="Team" />
      <div className="px-4 py-2">
        <Members
          contacts={contacts}
          self={self}
          onPromote={() => {}}
          onDemote={() => {}}
          onRemove={() => {}}
          onInvite={() => {}}
          onRevokeInvitation={() => {}}
        />
        <Outlet />
      </div>
    </div>
  )
}
