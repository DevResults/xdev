import { eventPromise } from "@herbcaudill/eventemitter42"
import { useNavigate } from "@remix-run/react"
import { createDevice } from "context/auth/createDevice"
import { getRootDocumentIdFromTeam } from "context/auth/getRootDocumentIdFromTeam"
import { initializeAuthRepo } from "context/auth/initializeAuthRepo"
import { parseInvitationCode } from "context/auth/parseInvitationCode"
import { useLocalState } from "hooks/useLocalState"
import { InvitationForm } from "../ui/InvitationForm"

export default function AuthorizeDevice() {
  const { userName, updateLocalState } = useLocalState()
  const navigate = useNavigate()

  // hooks ↑

  if (!userName) {
    navigate("/auth/begin")
    return
  }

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
        updateLocalState({ user, device, rootDocumentId, shareId })

        navigate("/")
      }}
    />
  )
}
