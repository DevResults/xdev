import { useInvitation } from "hooks/useInvitation"
import { useTeam } from "hooks/useTeam"
import { useLocation, useNavigate } from "react-router"
import type { ContactId } from "schema/Contact"
import { RevokeInvitationDialog } from "ui/RevokeInvitationDialog"

export default function RevokeInvitationPage() {
  const { userId } = useLocation().state as { userId: ContactId }

  const { self, contacts } = useTeam()
  const navigate = useNavigate()

  const contact = contacts[userId]
  const { invitation, revoke } = useInvitation(contact)

  // ----- ↑ hooks

  // Only admins can invite new members
  if (!self?.isAdmin) return null
  // Only existing invitations can be revoked
  if (!invitation) return null

  return (
    <RevokeInvitationDialog
      defaultOpen={true}
      onClose={async () => navigate("..")}
      contact={contact}
      invitation={invitation}
      revoke={revoke}
    />
  )
}
