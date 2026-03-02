import { useNavigate } from "react-router"
import { useDeviceInvitationGenerator } from "hooks/useDeviceInvitationGenerator"
import { useTeam } from "hooks/useTeam"
import { InviteDeviceDialog } from "ui/InviteDeviceDialog"

export default function DevicesInvitePage() {
  const { self } = useTeam()
  const navigate = useNavigate()

  const invitationCode = useDeviceInvitationGenerator()

  // Only admins can invite new members
  if (!self?.isAdmin) return null

  return (
    <InviteDeviceDialog
      defaultOpen={true}
      onClose={async () => navigate("..")}
      invitationCode={invitationCode}
    />
  )
}
