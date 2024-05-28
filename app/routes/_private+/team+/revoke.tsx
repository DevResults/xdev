import { useInvitation } from "hooks/useInvitation"
import { useTeam } from "hooks/useTeam"
import { useLocation, useNavigate } from "react-router-dom"
import { RevokeInvitationDialog } from "./ui/RevokeInvitationDialog"

export default function RevokeInvitation() {
  const { userId } = useLocation().state as { userId: string }

  const { self, getContact } = useTeam()
  const navigate = useNavigate()

  const contact = getContact(userId)
  const { invitation, revoke } = useInvitation(contact)

  // ----- ↑ hooks

  // Only admins can invite new members
  if (!self?.isAdmin) return null
  // Only existing invitations can be revoked
  if (!invitation) return null

  return (
    <RevokeInvitationDialog
      defaultOpen={true}
      onClose={() => navigate("..")}
      contact={contact}
      invitation={invitation}
      revoke={revoke}
    />
  )
}
