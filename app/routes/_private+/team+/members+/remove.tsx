import { useLocation, useNavigate } from "react-router-dom"
import { useTeam } from "hooks/useTeam"
import { useRootDocument } from "hooks/useRootDocument"
import { RemoveMemberDialog } from "ui/RemoveMemberDialog"
import type { ContactId } from "schema/Contact"

export default function RemoveMember() {
  const { userId } = useLocation().state as { userId: ContactId }
  const [_, changeRootDocument] = useRootDocument() // TODO this stuff should go through collections now

  const { contacts, self, team } = useTeam()
  const navigate = useNavigate()

  const contact = contacts[userId]
  function remove() {
    if (contact) {
      team.remove(contact.id)
      changeRootDocument(s => {
        delete s.contacts[contact.id]
      })
    }
  }

  // ----- ↑ hooks

  // Only admins can remove members
  if (!self?.isAdmin) return null

  return (
    <RemoveMemberDialog
      defaultOpen={true}
      onClose={() => navigate("..")}
      contact={contact}
      remove={remove}
    />
  )
}
