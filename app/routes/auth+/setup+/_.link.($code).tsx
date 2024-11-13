import { eventPromise } from "@herbcaudill/eventemitter42"
import { useNavigate } from "@remix-run/react"
import { createDevice } from "context/Auth/createDevice"
import { getRootDocumentIdFromTeam } from "context/Auth/getRootDocumentIdFromTeam"
import { initializeAuthRepo } from "context/Auth/initializeAuthRepo"
import { parseInvitationCode } from "context/Auth/parseInvitationCode"
import { useLocalState } from "hooks/useLocalState"
import { InvitationForm } from "ui/InvitationForm"

export default function AuthorizeDevice() {
  const { userName = "", update } = useLocalState()
  const navigate = useNavigate()

  // hooks ↑

  return (
    <InvitationForm
      heading="Link a device"
      onSubmit={async ({ invitationCode }) => {
        const device = createDevice({ userName }) // we'll temporarily use the userName instead of the userId
        const { auth } = await initializeAuthRepo({ device })

        const { shareId, invitationSeed } = parseInvitationCode(invitationCode)
        await auth.addInvitation({ shareId, invitationSeed, userName })

        // Once we're admitted, we'll get the Team data and the real User object
        const { team, user } = await eventPromise(auth, "joined")
        device.userId = user.userId

        const rootDocumentId = getRootDocumentIdFromTeam(team)
        update({ user, device, rootDocumentId, shareId })

        navigate("/")
      }}
    />
  )
}
