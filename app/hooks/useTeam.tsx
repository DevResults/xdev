import { useDocuments } from "@automerge/automerge-repo-react-hooks"
import { type Member } from "@localfirst/auth"
import { useRootDocument } from "hooks/useRootDocument"
import { by } from "lib/by"
import { useState } from "react"
import { type Contact, type ExtendedContact } from "types/types"
import { getInvitationStatus } from "../lib/getInvitationStatus"
import { useAuth } from "./useAuth"

/**
 * Takes our auth state and builds a bunch of useful derived state about the user and team.
 */
export function useTeam() {
  const authState = useAuth()
  const { user, team } = authState

  // Get the list of team members, and our list of linked devices, and keep them updated
  const [teamMembers, setMembers] = useState<Member[]>(team.members())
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
    .map(c => extendContact(c))
    .sort(by("lastName"))

  // Build a map of contacts by userId
  const contactMap = Object.fromEntries(contacts.map(c => [c.userId, c]))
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
    const isMember = team.has(contact.userId)
    const member = isMember ? teamMembers.find(m => m.userId === contact.userId) : undefined
    const isAdmin = isMember ? team.memberIsAdmin(contact.userId) : false
    const isSelf = contact.userId === user.userId
    const fullName = `${contact.firstName} ${contact.lastName}`
    const invitationStatus = isMember ? undefined : getInvitationStatus(team, contact.invitationId)
    return {
      ...contact,
      ...(isMember ? member : {}),
      isSelf,
      fullName,
      isAdmin,
      invitationStatus,
      isMember,
    }
  }
}
