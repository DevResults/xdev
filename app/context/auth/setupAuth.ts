import { eventPromise } from "@herbcaudill/eventemitter42"
import { createDevice } from "context/auth/createDevice"
import { getInitialContacts } from "context/auth/getInitialContacts"
import { initializeAuthRepo } from "context/auth/initializeAuthRepo"
import { parseInvitationCode } from "context/auth/parseInvitationCode"
import { storeRootDocumentIdOnTeam } from "context/auth/storeRootDocumentIdOnTeam"
import { Contact, SharedState } from "types/types"
import { AuthSetupInfo, SetupResult } from "./types"
import { getRootDocumentIdFromTeam } from "./getRootDocumentIdFromTeam"
import { pause } from "lib/pause"

const TIMEOUT = 10000

/**
 * Called by AuthContextProvider. Takes the setup info returned by one of the auth routes and uses
 * it to instantiate all the things that we'll need (device, user, team, auth, repo)
 * */
export const setupAuth = async (setupInfo: AuthSetupInfo): Promise<SetupResult> => {
  switch (setupInfo.action) {
    // If we're joining a team as a new member, we'll have a user name and an invitation code.
    case "join-team": {
      const { userName, invitationCode } = setupInfo

      const user = Auth.createUser(userName) as UserWithSecrets
      const device = createDevice(user.userId)
      const { auth, repo } = await initializeAuthRepo({ user, device })

      const { shareId, invitationSeed } = parseInvitationCode(invitationCode)

      // Add the invitation to the auth provider, which will try to use it to connect with
      // any peers that are members of the team.
      auth.addInvitation({ shareId, invitationSeed, userName })

      // TODO: We need to (1) time out if we don't get admitted, and (2) handle any errors (e.g. bad
      // share ID or bad invitation code)

      auth.on("remoteError", error => {
        throw new Error(error.message)
      })
      auth.on("localError", error => {
        throw new Error(error.message)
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

      return { device, user, team, auth, repo }
    }

    case "authorize-device": {
      const { userName, invitationCode } = setupInfo

      const device = createDevice(userName) // we'll temporarily use the userName instead of the userId
      const { auth, repo } = await initializeAuthRepo({ device })

      const { shareId, invitationSeed } = parseInvitationCode(invitationCode)
      auth.addInvitation({ shareId, invitationSeed, userName })

      // TODO: We need to (1) time out if we don't get admitted, and (2) handle any errors (e.g. bad
      // share ID or bad invitation code)

      // Once we're admitted, we'll get the Team data and the real User object
      const { team, user } = await eventPromise(auth, "joined")
      device.userId = user.userId

      return { device, user, team, auth, repo }
    }

    case "create-team": {
      const { userName, teamName } = setupInfo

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

      return { device, user, team, auth, repo }
    }
  }
}

const withTimeout = async (
  promise: Promise<any>,
  options: { timeout?: number; message?: string } = {},
) => {
  const { timeout = 5000, message = "Operation timed out" } = options
  const timeoutError = new Error(message)
  const result = await Promise.race([pause(timeout).then(() => timeoutError), promise])
  if (result === timeoutError) throw timeoutError
  return result
}
