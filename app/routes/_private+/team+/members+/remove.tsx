import { useDatabase } from "hooks/useDatabase"
import { useTeam } from "hooks/useTeam"
import { $ } from "lib/Effect"
import { useLocation, useNavigate } from "react-router-dom"
import type { ContactId } from "schema/Contact"
import { RemoveMemberDialog } from "ui/RemoveMemberDialog"

export default function RemoveMember() {
  const { userId } = useLocation().state as { userId: ContactId }
  const { contacts } = useDatabase()

  const { self, team } = useTeam()
  const navigate = useNavigate()

  // ----- ↑ hooks

  // Only admins can remove members
  if (!self?.isAdmin) return null

  const contact = $(contacts.find(userId))

  return (
    <RemoveMemberDialog
      defaultOpen={true}
      onClose={() => navigate("..")}
      contact={contact}
      remove={() => {
        team.remove(contact.id)
        contacts.destroy(contact.id)
      }}
    />
  )
}
