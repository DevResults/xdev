import { createDevice } from "context/auth/createDevice"
import { getInitialContacts } from "context/auth/getInitialContacts"
import { initializeAuthRepo } from "context/auth/initializeAuthRepo"
import { storeRootDocumentIdOnTeam } from "context/auth/storeRootDocumentIdOnTeam"
import { useLocalState } from "hooks/useLocalState"
import { Contact, SharedState } from "types/types"
import { button } from "ui/cva/button"

export default function CreateTeam() {
  const [teamName, setTeamName] = useState<string>("DevResults")
  const { userName, updateLocalState } = useLocalState()
  const navigate = useNavigate()

  // hooks ↑

  if (!userName) {
    navigate("/auth/begin")
    return
  }

  return (
    <form
      className="flex flex-col space-y-4 p-4 "
      onSubmit={async e => {
        e.preventDefault()
        if (!teamName || teamName.length === 0) return

        // Create new user and device
        const user = Auth.createUser(userName)
        const device = createDevice(user.userId)

        // Create repo and auth provider
        const { auth, repo } = await initializeAuthRepo({ user, device })

        // The auth provider creates a team, registers it with the server, and waits for connection
        const team = await auth.createTeam(teamName)

        // Create contact documents
        const contacts = getInitialContacts(user, teamName)
        const contactDocumentIds = contacts.map(contact => {
          const contactHandle = repo.create(contact as Contact) // missing documentId but we'll fix that
          const { documentId } = contactHandle
          contactHandle.change(s => (s.documentId = documentId))
          return documentId
        })

        // Initialize the root document.
        const rootDocHandle = repo.create<SharedState>({
          dones: [],
          contacts: contactDocumentIds,
        })
        const rootDocumentId = rootDocHandle.documentId

        // Store the root document ID on the team so other devices can find it
        storeRootDocumentIdOnTeam(team, rootDocumentId)

        const shareId = getShareId(team)
        updateLocalState({ user, device, rootDocumentId, shareId })

        navigate("/")
      }}
    >
      <h3 className="text-lg font-bold">Create a team</h3>
      <p>
        <label htmlFor="teamName">Enter a name for your team:</label>
      </p>

      <div className="flex flex-col sm:flex-row sm:space-x-2 sm:space-y-0">
        <input
          type="text"
          className="textbox-auth w-[18em]"
          id="teamName"
          name="teamName"
          autoFocus
          value={teamName}
          onChange={e => setTeamName(e.target.value)}
        />
        <button
          type="submit"
          className={cx(button({ intent: "primary" }), "justify-center sm:justify-stretch")}
        >
          Create team
        </button>
      </div>
    </form>
  )
}
