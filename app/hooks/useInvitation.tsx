import type { Invitation } from "@localfirst/auth"
import { useTeam } from "hooks/useTeam"
import { $ } from "lib/Effect"
import { useEffect, useState } from "react"
import { type ExtendedContact } from "schema/ExtendedContact"
import { useDatabase } from "./useDatabase"

export function useInvitation(contact: ExtendedContact) {
  const [invitation, setInvitation] = useState<Invitation>()
  const { contacts } = useDatabase()
  const { team } = useTeam()

  useEffect(() => {
    if (contact?.invitationId) {
      setInvitation(team.getInvitation(contact.invitationId) as Invitation)
    }
  }, [team, contact])

  function revoke() {
    if (invitation) {
      // revoke the invitation
      team.revokeInvitation(invitation?.id)

      // update the contact record
      const updated = { ...contact, invitationId: undefined }
      $(contacts.update(updated))
    }
  }

  return { invitation, revoke }
}
