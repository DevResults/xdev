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
import { CopyCode } from "../../team+/ui/CopyCode"

export function InviteDeviceDialog({ onClose, invitationCode, defaultOpen = false }: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  useEffect(() => {
    setIsOpen(defaultOpen)
  }, [invitationCode])

  if (!invitationCode) return null

  const url = `${window.location.origin}/link/${invitationCode}`

  return (
    <Dialog
      open={isOpen}
      onOpenChange={open => {
        setIsOpen(open)
        if (!open) onClose()
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Link another device</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col space-y-4">
            <p>Scan this code on your other device.</p>
            <div className="flex justify-center p-2">
              <QRCode value={url} size={128} />
            </div>
            <p>Or, enter this code.</p>
            <CopyCode label="Copy code" labelAfter="Code copied" code={invitationCode} />
          </div>
        </DialogBody>
        <DialogFooter>
          <Button
            intent="primary"
            size="md"
            onClick={() => {
              onClose?.()
              setIsOpen(false)
            }}
          >
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export type Props = {
  onClose: () => void
  invitationCode?: string
  defaultOpen?: boolean
}
