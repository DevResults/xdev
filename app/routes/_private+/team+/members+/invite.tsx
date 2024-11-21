import { useDatabase } from "hooks/useDatabase"
import { useMemberInvitationGenerator } from "hooks/useMemberInvitationGenerator"
import { useTeam } from "hooks/useTeam"
import { useLocation, useNavigate } from "react-router-dom"
import { type ContactId, type ExtendedContact } from "schema/Contact"
import { InviteMemberDialog } from "ui/InviteMemberDialog"

export default function InviteMember() {
  // the userId of the contact we're inviting is passed in the location state
  const { userId } = useLocation().state as { userId: ContactId }
  const { contacts } = useDatabase()
  const { self } = useTeam()
  const navigate = useNavigate()

  // look up the contact information for the user we're inviting
  const contact = contacts.find(userId) as ExtendedContact

  // generate an invitation code for the contact
  const invitationCode = useMemberInvitationGenerator(contact)

  // ↑ hooks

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
