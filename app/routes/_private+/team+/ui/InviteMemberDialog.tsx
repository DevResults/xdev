import { Dialog } from "ui/Dialog"
import { CopyCode } from "./CopyCode"
import { button } from "ui/cva/button"
import { Props } from "../invite"

export function InviteMemberDialog({ afterLeave, contact, invitationCode }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  useEffect(() => {
    setIsOpen(true)
  }, [contact])

  if (!invitationCode) return null

  const url = `${window.location.origin}/setup/join-team/${invitationCode}`
  return (
    <Dialog
      isOpen={isOpen}
      title={`Invite member`}
      onClose={() => setIsOpen(false)}
      afterLeave={afterLeave}
      children={
        <div className="flex flex-col space-y-4">
          <p>Copy this code and send it to {contact.firstName}.</p>
          {/* Note: the thin spaces after the words 'code' and 'link' are there to make the button have the same size before and after */}
          <CopyCode label="Copy code     " labelAfter="Code copied" code={invitationCode} />
          <p>Or, you can send {contact.firstName} this link.</p>
          <CopyCode label="Copy link     " labelAfter="Link copied" code={url} />
        </div>
      }
      buttons={
        <button
          className={button({ intent: "primary", size: "md" })}
          onClick={() => setIsOpen(false)}
        >
          Done
        </button>
      }
    />
  )
}
