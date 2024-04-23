import { useTeam } from "hooks/useTeam"
import { useInvitationGenerator } from "hooks/useInvitationGenerator"
import { InviteDeviceDialog } from "./ui/InviteDeviceDialog"

export default function InviteMember() {
  const { userId } = useLocation().state as { userId: string }

  const { getContact, self } = useTeam()
  const navigate = useNavigate()

  const contact = getContact(userId)
  const invitationCode = useInvitationGenerator(contact)

  // ----- ↑ hooks

  // Only admins can invite new members
  if (!self?.isAdmin) return null

  return (
    <InviteDeviceDialog
      defaultOpen={true}
      onClose={() => navigate("..")}
      invitationCode={invitationCode}
    />
  )
}
