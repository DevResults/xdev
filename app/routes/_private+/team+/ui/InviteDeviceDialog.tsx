import { Button } from "@ui/button"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@ui/dialog"
import { CopyCode } from "./CopyCode"

export function InviteDeviceDialog({ onClose, invitationCode, defaultOpen = false }: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  useEffect(() => {
    setIsOpen(defaultOpen)
  }, [invitationCode])

  if (!invitationCode) return null

  const url = `${window.location.origin}/setup/join/${invitationCode}`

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
            <p>Enter this code on your other device.</p>
            <CopyCode label="Copy code" labelAfter="Code copied" code={invitationCode} />
            {/* <p>Or, you can send {contact.firstName} this link.</p>
            <CopyCode label="Copy link" labelAfter="Link copied" code={url} /> */}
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
  invitationCode?: string
  defaultOpen?: boolean
}
