import type { Meta, StoryObj } from "@storybook/react"
import { withRouter } from "storybook-addon-remix-react-router"
import { ExtendedContact } from "types/types"
import { TeamMembers } from "../TeamMembers"
import { storyContact } from "./storyContact"

const meta: Meta<typeof TeamMembers> = {
  component: TeamMembers,
  parameters: {
    controls: { include: [] },
  },
  args: {},
  decorators: [withRouter],
}

export default meta
type Story = StoryObj<typeof meta>

// STORIES

export const FirstUse = makeStory([
  storyContact("ritika", { admin: true, self: true }),
  storyContact("fred"),
  storyContact("herb"),
])

export const AllMembers = makeStory([
  storyContact("ritika", { admin: true, self: true }),
  storyContact("fred", { member: true }),
  storyContact("herb", { member: true }),
])

export const AllAdmins = makeStory([
  storyContact("ritika", { admin: true, self: true }),
  storyContact("fred", { admin: true }),
  storyContact("herb", { admin: true }),
])

export const SelfIsNotAdmin = makeStory([
  storyContact("ritika", { member: true, self: true }),
  storyContact("fred", { admin: true }),
  storyContact("herb"),
])

export const PendingInvitation = makeStory([
  storyContact("ritika", { admin: true, self: true }),
  storyContact("fred"),
  storyContact("herb", { invitationStatus: "PENDING" }),
])

export const RevokedInvitation = makeStory([
  storyContact("ritika", { admin: true, self: true }),
  storyContact("fred"),
  storyContact("herb", { invitationStatus: "REVOKED" }),
])

export const ExpiredInvitation = makeStory([
  storyContact("ritika", { admin: true, self: true }),
  storyContact("fred"),
  storyContact("herb", { invitationStatus: "EXPIRED" }),
])

// HELPERS

function makeStory(contacts: ExtendedContact[]): Story {
  return {
    args: {
      contacts,
      self: contacts.find(c => c.isSelf)!,
    },
  }
}
