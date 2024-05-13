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
import { type Contact } from "types/types"
import { type Invitation } from "@localfirst/auth"

export function InvitationDialog({
  onClose = () => {},
  contact,
  invitation,
  revoke = () => {},
  defaultOpen = false,
}: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  useEffect(() => {
    setIsOpen(defaultOpen)
  }, [contact])

  if (!invitation) return null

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
          <DialogTitle>Revoke invitation</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col space-y-4">
            <p>{contact.firstName} is invited.</p>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button
            intent="neutral"
            size="md"
            onClick={() => {
              onClose()
              setIsOpen(false)
            }}
          >
            Cancel
          </Button>
          <Button
            intent="danger"
            size="md"
            onClick={() => {
              revoke()
              onClose()
              setIsOpen(false)
            }}
          >
            Revoke
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export type Props = {
  onClose: () => void
  contact: Contact
  invitation: Invitation
  revoke: () => void
  defaultOpen?: boolean
}
