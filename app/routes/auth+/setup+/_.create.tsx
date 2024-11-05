// not sure why but these result in false positives; for example eslint thinks Auth.createUser() returns any
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import { createUser } from "@localfirst/auth"
import { getShareId } from "@localfirst/auth-provider-automerge-repo"
import { useNavigate } from "@remix-run/react"
import { createDevice, type UserInfo } from "context/auth/createDevice"
import { getInitialContacts } from "context/auth/getInitialContacts"
import { initializeAuthRepo } from "context/auth/initializeAuthRepo"
import { storeRootDocumentIdOnTeam } from "context/auth/storeRootDocumentIdOnTeam"
import type { Mutable } from "effect/Types"
import { useLocalState } from "hooks/useLocalState"
import { type Contact } from "schema/Contact"
import { type SharedState } from "types/types"
import { TeamNameForm } from "../ui/TeamNameForm"

export default function CreateTeam() {
  const { userName, update } = useLocalState()
  const navigate = useNavigate()

  // hooks ↑

  if (!userName) {
    navigate("/auth/begin")
    return null
  }

  const teamName = "DevResults"

  return (
    <TeamNameForm
      teamName={teamName}
      onSubmit={async ({ teamName }) => {
        // Create new user and device
        const user = createUser(userName)
        const device = createDevice(user as UserInfo)

        // Create repo and auth provider
        const { auth, repo } = await initializeAuthRepo({ user, device })

        // The auth provider creates a team, registers it with the server, and waits for connection
        const team = await auth.createTeam(teamName)

        // Create contact documents
        const contacts = getInitialContacts(user, teamName)
        const contactDocumentIds = contacts.map(contact => {
          const contactHandle = repo.create(contact) // missing documentId but we'll fix that
          const { documentId } = contactHandle
          contactHandle.change((s: Mutable<Contact>) => {
            s.documentId = documentId
          })
          return documentId
        })

        // Initialize the root document.
        const rootDocHandle = repo.create<SharedState>({
          dones: {},
          contacts: contactDocumentIds,
        })
        const rootDocumentId = rootDocHandle.documentId

        // Store the root document ID on the team so other devices can find it
        storeRootDocumentIdOnTeam(team, rootDocumentId)

        const shareId = getShareId(team)
        update({ user, device, rootDocumentId, shareId })

        navigate("/")
      }}
    />
  )
}
