import { useMemberInvitationGenerator } from "hooks/useMemberInvitationGenerator"
import { useTeam } from "hooks/useTeam"
import { useLocation, useNavigate } from "react-router-dom"
import { InviteMemberDialog } from "./ui/InviteMemberDialog"

export default function InviteMember() {
  const { userId } = useLocation().state as { userId: string }

  const { getContact, self } = useTeam()
  const navigate = useNavigate()

  const contact = getContact(userId)
  const invitationCode = useMemberInvitationGenerator(contact)

  // ----- ↑ hooks

  // Only admins can invite new members
  if (!self?.isAdmin) return null

  return (
    <InviteMemberDialog
      defaultOpen={true}
      onClose={() => navigate("..")}
      contact={contact}
      invitationCode={invitationCode}
    />
  )
}
