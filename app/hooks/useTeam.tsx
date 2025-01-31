import { type Member } from "@localfirst/auth"
import { useRootDocument } from "hooks/useRootDocument"
import { useState } from "react"
import { type ContactId } from "schema/Contact"
import { useAuth } from "./useAuth"

/**
 * Takes our auth state and builds a bunch of useful derived state about the user and team.
 */
export const useTeam = () => {
  const authState = useAuth()
  const { user, team } = authState

  // Get the list of team members, and our list of linked devices, and keep them updated
  const [_, setMembers] = useState<Member[]>(team.members())
  const [devices, setDevices] = useState(team.members(user.userId).devices)
  team.on("updated", () => {
    setMembers(team.members())
    setDevices(team.members(user.userId).devices)
  })

  const [rootDoc] = useRootDocument()
  const contacts = rootDoc ? rootDoc.extendedContacts({ user, team }) : {}

  // Identify our own extended contact
  const self = contacts[user.userId as ContactId]

  return {
    ...authState,
    self,
    devices,
    contacts,
  }
}
