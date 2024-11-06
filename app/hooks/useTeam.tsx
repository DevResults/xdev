import { useDocuments } from "@automerge/automerge-repo-react-hooks"
import { type Member } from "@localfirst/auth"
import { useRootDocument } from "hooks/useRootDocument"
import { by } from "lib/by"
import { useState } from "react"
import { ExtendedContact, type Contact } from "schema/Contact"
import { getInvitationStatus } from "../lib/getInvitationStatus"
import { useAuth } from "./useAuth"

/**
 * Takes our auth state and builds a bunch of useful derived state about the user and team.
 */
export function useTeam() {
  const authState = useAuth()
  const { user, team } = authState

  // Get the list of team members, and our list of linked devices, and keep them updated
  const [_, setMembers] = useState<Member[]>(team.members())
  const [devices, setDevices] = useState(team.members(user.userId).devices)
  team.on("updated", () => {
    setMembers(team.members())
    setDevices(team.members(user.userId).devices)
  })

  // Get the contact documents for the team, and join with membership information
  const [rootDoc] = useRootDocument()
  const { contacts: contactIds = [] } = rootDoc ?? {}
  const contactDocs = useDocuments<Contact>(contactIds)
  const contacts = Object.values(contactDocs)
    .filter(c => c.lastName !== undefined)
    .map(c => extendContact(c))
    .sort(by("lastName"))
  console.log(JSON.stringify({ contactDocs }))

  // Build a map of contacts by userId
  const contactMap = Object.fromEntries(contacts.map(c => [c.id, c]))
  const getContact = (userId: string) => contactMap[userId]

  // Identify our own extended contact
  const self = getContact(user.userId)

  return {
    // state
    ...authState,
    self,
    devices,
    contacts,

    // functions
    getContact,
  }

  function extendContact(contact: Contact): ExtendedContact {
    console.log("*** EXTEND CONTACT")
    const isMember = team.has(contact.id)
    // const member = isMember ? teamMembers.find(m => m.userId === contact.id) : undefined
    const isAdmin = isMember ? team.memberIsAdmin(contact.id) : false
    const isSelf = contact.id === user.userId
    const invitationStatus = isMember ? undefined : getInvitationStatus(team, contact.invitationId)
    return new ExtendedContact({
      ...contact,
      // TODO
      // ...(isMember ? member : {}),
      isSelf,
      isAdmin,
      invitationStatus,
      isMember,
    })
  }
}
