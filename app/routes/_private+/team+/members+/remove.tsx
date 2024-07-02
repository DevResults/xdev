import { useLocation, useNavigate } from "react-router-dom"
import { useTeam } from "hooks/useTeam"
import { useRootDocument } from "hooks/useRootDocument"
import { RemoveMemberDialog } from "./ui/RemoveMemberDialog"

export default function RemoveMember() {
  const { userId } = useLocation().state as { userId: string }
  const [_, changeRootDocument] = useRootDocument()

  const { getContact, self, team } = useTeam()
  const navigate = useNavigate()

  const contact = getContact(userId)
  function remove() {
    if (contact) {
      team.remove(contact.userId)
      changeRootDocument(s => {
        s.contacts = s.contacts.filter(d => d !== contact.documentId)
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
