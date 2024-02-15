import { getShareId } from "@localfirst/auth-provider-automerge-repo"
import { useState } from "react"
import { useAuth } from "../../../hooks/useAuth"
import { Button } from "../../../components/Button"
import { Dialog } from "../../../components/Dialog"
import { CopyCode } from "./CopyCode"
import { randomKey } from "@localfirst/crypto"
import { HOUR } from "../../../util/constants"
import type { UnixTimestamp } from "@localfirst/auth"
import { useTeam } from "../../../hooks/useTeam"
import { useDocument } from "@automerge/automerge-repo-react-hooks"
import type { DocumentId } from "@automerge/automerge-repo"
import type { Contact } from "../../../types"

export const InviteMember = ({ userId }: { userId: string }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [invitationCode, setInvitationCode] = useState<string>()
  const { contactMap, team, self } = useTeam()
  const contactDocumentId = contactMap[userId]?.documentId as DocumentId
  const [contactDoc, changeContactDoc] = useDocument<Contact>(contactDocumentId)

  const { firstName, lastName } = contactDoc ?? {}

  // ----- ↑ hooks

  // Only admins can invite new members
  if (!self?.isAdmin) return null

  const onCancel = () => setIsOpen(false)

  const inviteMember = () => {
    const seed = randomKey(4)

    // Create an invitation that expires in 48 hours and can only be used once
    const expiration = (Date.now() + 48 * HOUR) as UnixTimestamp
    const maxUses = 1
    const { id } = team.inviteMember({ seed, expiration, maxUses })

    // Record the invitation on the contact's document
    changeContactDoc(s => (s.invitationId = id))

    // The "invitation code" that we give the member is the shareId + the invitation seed
    const shareId = getShareId(team)
    setInvitationCode(`${shareId}${seed}`)
  }

  return (
    <>
      <button
        className="button button-primary button-xs"
        onClick={() => {
          setIsOpen(true)
          inviteMember()
        }}
      >
        Invite
      </button>
      <Dialog
        isOpen={isOpen}
        title={`Invite member`}
        onClose={onCancel}
        children={
          <div className="flex flex-col space-y-4">
            <p>Copy this code and send it to {firstName}.</p>
            <CopyCode code={invitationCode!} />
          </div>
        }
        buttons={
          <>
            <Button onClick={onCancel} color="primary">
              Done
            </Button>
          </>
        }
      />
    </>
  )
}
