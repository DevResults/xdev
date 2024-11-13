// not sure why but these result in false positives; for example eslint thinks Auth.createUser() returns any
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import { createUser } from "@localfirst/auth"
import { getShareId } from "@localfirst/auth-provider-automerge-repo"
import { useNavigate } from "@remix-run/react"
import { createDevice, type UserInfo } from "context/Auth/createDevice"
import { getInitialContacts } from "context/Auth/getInitialContacts"
import { initializeAuthRepo } from "context/Auth/initializeAuthRepo"
import { storeRootDocumentIdOnTeam } from "context/Auth/storeRootDocumentIdOnTeam"
import { useLocalState } from "hooks/useLocalState"
import { type AppDataEncoded } from "schema/Root"
import { TeamNameForm } from "ui/TeamNameForm"

export default function CreateTeam() {
  const { userName, update } = useLocalState()
  const navigate = useNavigate()

  // hooks ↑

  if (!userName) {
    navigate("/auth/begin")
    return null
  }

  const defaultTeamName = "DevResults"

  return (
    <TeamNameForm
      teamName={defaultTeamName}
      onSubmit={async ({ teamName }) => {
        // Create new user and device
        const user = createUser(userName)
        const device = createDevice(user as UserInfo)

        // Create repo and auth provider
        const { auth, repo } = await initializeAuthRepo({ user, device })

        // The auth provider creates a team, registers it with the server, and waits for connection
        const team = await auth.createTeam(teamName)

        // Initialize the root document
        const contacts = getInitialContacts(user, teamName)
        const rootDoc: AppDataEncoded = {
          contacts: Object.fromEntries(contacts.map(contact => [contact.id, contact])),
          projects: {},
          clients: {},
          doneEntries: {},
          timeEntries: {},
        }

        // Store the root document in the repo and get a document ID
        const rootDocHandle = repo.create(rootDoc)
        const rootDocumentId = rootDocHandle.documentId

        // Store the root document ID on the team so other devices can find it
        storeRootDocumentIdOnTeam(team, rootDocumentId)

        // Get the share ID and update local state
        const shareId = getShareId(team)
        update({ user, device, rootDocumentId, shareId })

        // Navigate to the app
        navigate("/")
      }}
    />
  )
}
