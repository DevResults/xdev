import { useDocuments } from "@automerge/automerge-repo-react-hooks"
import { type Member } from "@localfirst/auth"
import { useRootDocument } from "hooks/useRootDocument"
import { by } from "lib/by"
import { useState } from "react"
import { type Contact, type ExtendedContact } from "types/types"
import { getInvitationStatus } from "../lib/getInvitationStatus"
import { useAuth } from "./useAuth"

export function useTeam() {
  const { device, user, team } = useAuth()
  const [rootDoc] = useRootDocument()

  // Team members
  const { contacts: contactIds = [] } = rootDoc ?? {}
  const contactDocs = useDocuments<Contact>(contactIds)

  const [teamMembers, setMembers] = useState<Member[]>(team.members())

  // hooks ↑

  // Update team members when the team changes
  team.on("updated", () => setMembers(team.members()))

  // Join contact docs with team members

  const contacts: ExtendedContact[] = Object.values(contactDocs)
    .map(contact => {
      const isMember = team.has(contact.userId)
      const member = isMember ? teamMembers.find(m => m.userId === contact.userId) : undefined
      const isAdmin = isMember ? team.memberIsAdmin(contact.userId) : false
      const isSelf = contact.userId === user.userId
      const fullName = `${contact.firstName} ${contact.lastName}`
      const invitationStatus =
        isMember ? undefined : getInvitationStatus(team, contact.invitationId)
      return {
        isSelf,
        fullName,
        isAdmin,
        invitationStatus,
        isMember,
        ...(isMember ? member : {}),
        ...contact,
      }
    })
    .sort(by("lastName"))

  const contactMap = Object.fromEntries(contacts.map(c => [c.userId, c]))
  const getContact = (userId: string) => contactMap[userId]
  const self = getContact(user.userId)

  const { devices } = team.members(user.userId)

  return {
    // auth state
    device,
    user,
    team,

    // device list from team
    devices,

    // extended contacts
    contacts,
    contactMap,
    getContact,
    self,
  }
}
