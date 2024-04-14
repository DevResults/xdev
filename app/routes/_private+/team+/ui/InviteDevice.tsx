import { getShareId } from "@localfirst/auth-provider-automerge-repo"
import { useAuth } from "context/auth/useAuth"
import { useState } from "react"
import { Dialog } from "ui/Dialog"
import { Button } from "@ui/button"
import { CopyCode } from "./CopyCode"

export const InviteDevice = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [invitationCode, setInvitationCode] = useState<string>()
  const { team } = useAuth()

  // ----- ↑ hooks

  const onCancel = () => setIsOpen(false)

  const inviteDevice = () => {
    const { seed } = team.inviteDevice()
    const shareId = getShareId(team)
    setInvitationCode(`${shareId}${seed}`)
  }

  return (
    <>
      <Button
        onClick={() => {
          setIsOpen(true)
          inviteDevice()
        }}
      >
        Add device
      </Button>
      <Dialog
        isOpen={isOpen}
        title={`Add device`}
        onClose={onCancel}
        children={
          <div className="flex flex-col space-y-4">
            <p>Enter this code to link a new device to your account.</p>
            <CopyCode code={invitationCode!} />
          </div>
        }
        buttons={
          <>
            <Button onClick={onCancel} intent="primary">
              Done
            </Button>
          </>
        }
      />
    </>
  )
}
