import { Button } from "@ui/button"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@ui/dialog"
import { useEffect, useState } from "react"
import QRCode from "react-qr-code"
import { type Contact } from "types/types"
import { CopyCode } from "../../../../../ui/CopyCode"

export function InviteMemberDialog({
  onClose,
  contact,
  invitationCode,
  defaultOpen = false,
}: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  useEffect(() => {
    setIsOpen(defaultOpen)
  }, [contact])

  if (!invitationCode) return null

  const url = `${window.location.origin}/join/${invitationCode}`

  return (
    <Dialog
      open={isOpen}
      onOpenChange={open => {
        setIsOpen(open)
        if (!open) onClose()
      }}
    >
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Invite member</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col space-y-4">
            <p>{contact.firstName} can scan this code to join.</p>
            <div className="flex justify-center p-2">
              <QRCode value={url} size={128} />
            </div>
            <p>Or, copy this code and send it to {contact.firstName}.</p>
            <CopyCode label="Copy code" labelAfter="Code copied" code={invitationCode} />
            <p>Or, you can send {contact.firstName} this link.</p>
            <CopyCode label="Copy link" labelAfter="Link copied" code={url} />
          </div>
        </DialogBody>
        <DialogFooter>
          <Button intent="primary" size="md" onClick={() => setIsOpen(false)}>
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export type Props = {
  onClose: () => void
  contact: Contact
  invitationCode?: string
  defaultOpen?: boolean
}
