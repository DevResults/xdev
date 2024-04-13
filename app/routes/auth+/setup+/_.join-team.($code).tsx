import { eventPromise } from "@herbcaudill/eventemitter42"
import { AuthError, AuthErrorType } from "@localfirst/auth-provider-automerge-repo"
import { InvitationForm } from "context/auth/InvitationForm"
import { createDevice } from "context/auth/createDevice"
import { getRootDocumentIdFromTeam } from "context/auth/getRootDocumentIdFromTeam"
import { initializeAuthRepo } from "context/auth/initializeAuthRepo"
import { parseInvitationCode } from "context/auth/parseInvitationCode"
import { useLocalState } from "hooks/useLocalState"
import { withTimeout } from "lib/withTimeout"
import { Contact, SharedState } from "types/types"
import { ErrorScreen } from "ui/ErrorScreen"
import { button } from "ui/cva/button"

export default function JoinTeam() {
  const { userName, updateLocalState } = useLocalState()
  const navigate = useNavigate()
  const invitationCodeFromUrl = useParams().code
  const [error, setError] = useState<string | undefined>(undefined)

  // hooks ↑

  if (!userName) {
    navigate("/auth/begin")
    return
  }

  const joinWithCode = async (invitationCode: string) => {
    const user = Auth.createUser(userName) as UserWithSecrets
    const device = createDevice(user.userId)

    const { auth, repo } = await initializeAuthRepo({ user, device })

    const { shareId, invitationSeed } = parseInvitationCode(invitationCode)

    // Add the invitation to the auth provider, which will try to use it to connect with
    // any peers that are members of the team.

    try {
      await auth.addInvitation({ shareId, invitationSeed, userName })
    } catch (error) {
      if (error instanceof AuthError) {
        const { message, name } = error
        switch (name as AuthErrorType) {
          case "INVALID_INVITATION_CODE": {
            setError("That invitation code didn't work! Did you enter it correctly?")
            break
          }
        }
      } else throw error
    }

    auth.on("remoteError", error => {
      setError(error.message)
      // throw new Error(error.message)
    })
    auth.on("localError", error => {
      setError(error.message)
      // throw new Error(error.message)
    })

    const { team } = await withTimeout(eventPromise(auth, "joined"))

    // At this point, we still don't know who we are 😳 - specifically, which contact document is
    // ours. When we were invited, our invitation ID was recorded on our contact document. We can
    // use our invitation seed to derive our invitation ID, and then look up our contact document.

    // Our invitation ID was originally derived from the invitation seed; we can use the same method
    // to derive it again.
    const invitationId = Auth.invitation.deriveId(invitationSeed)

    // Now we need the contact document that's linked to our invitation. We can't use `useTeam`
    // here because it relies on auth context already existing. But we do have the repo, and we can
    // get the root document ID from the team, and get the list of contacts from there.
    const rootDocumentId = getRootDocumentIdFromTeam(team)
    const rootDoc = await repo.load<SharedState>(rootDocumentId)
    const contactDocs = await repo.load<Contact>(rootDoc.contacts)
    const ourContactDoc = contactDocs.find(doc => doc?.invitationId === invitationId)

    if (!ourContactDoc)
      throw new Error(`Didn't find a contact doc containing our invitation ID ${invitationId}`)

    // Update the contact document with our new user ID
    const ourContactDocHandle = repo.find<Contact>(ourContactDoc.documentId)
    ourContactDocHandle.change(s => (s.userId = user.userId))

    updateLocalState({ user, device, rootDocumentId, shareId })

    navigate("/")
  }

  return invitationCodeFromUrl ?
      // Take invitation code from URL & confirm
      <div
        className={cx(
          "m-auto", //
          "flex flex-col items-center gap-4 space-y-2",
        )}
      >
        <div className="text-5xl">
          <div className="inline-block -rotate-15 transform align-text-bottom">💌</div>
        </div>

        <p>You've clicked an invitation link to join a team.</p>
        <p>
          <button
            onClick={() => joinWithCode(invitationCodeFromUrl)}
            className={cx(button({ size: "lg", intent: "primary" }), "justify-stretch")}
          >
            Join
          </button>
        </p>
      </div>
      // Show input for entering invitation code
    : <InvitationForm heading="Join a team" error={error} onSubmit={joinWithCode} />
}
