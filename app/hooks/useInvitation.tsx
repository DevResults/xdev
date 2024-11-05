import type { Invitation } from "@localfirst/auth"
import { useTeam } from "hooks/useTeam"
import { type Contact, type ExtendedContact } from "schema/Contact"
import { useEffect, useState } from "react"
import { useDocument } from "@automerge/automerge-repo-react-hooks"

export function useInvitation(contact?: ExtendedContact) {
  const [invitation, setInvitation] = useState<Invitation>()
  const [_, changeContactDoc] = useDocument<Contact>(contact?.documentId)

  const { team } = useTeam()

  useEffect(() => {
    if (contact?.invitationId) {
      setInvitation(team.getInvitation(contact.invitationId) as Invitation)
    }
  }, [team, contact])

  function revoke() {
    if (invitation) {
      team.revokeInvitation(invitation?.id)

      // Record the revocation on the contact's document
      changeContactDoc(s => {
        delete s.invitationId
      })
    }
  }

  return { invitation, revoke }
}
