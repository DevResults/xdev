import { useDocument } from "@automerge/automerge-repo-react-hooks"
import type { Invitation } from "@localfirst/auth"
import { type Mutable } from "effect/Types"
import { useTeam } from "hooks/useTeam"
import { useEffect, useState } from "react"
import { type Contact } from "schema/Contact"
import { type ExtendedContact } from "schema/ExtendedContact"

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
      changeContactDoc((s: Mutable<Contact>) => {
        delete s.invitationId
      })
    }
  }

  return { invitation, revoke }
}
