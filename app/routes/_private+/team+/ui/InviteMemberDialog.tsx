import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@ui/dialog"
import { CopyCode } from "./CopyCode"
import { Button } from "@ui/button"
import { Props } from "../invite"
import { set } from "react-hook-form"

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
          <DialogTitle>Invite member</DialogTitle>
        </DialogHeader>
        <DialogDescription>
          <div className="flex flex-col space-y-4">
            <p>Copy this code and send it to {contact.firstName}.</p>
            <CopyCode label="Copy code" labelAfter="Code copied" code={invitationCode} />
            <p>Or, you can send {contact.firstName} this link.</p>
            <CopyCode label="Copy link" labelAfter="Link copied" code={url} />
          </div>
        </DialogDescription>
        <DialogFooter>
          <Button intent="primary" size="md" onClick={() => setIsOpen(false)}>
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
