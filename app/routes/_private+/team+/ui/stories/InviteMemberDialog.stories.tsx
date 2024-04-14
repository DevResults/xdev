import type { Meta, StoryObj } from "@storybook/react"
import { withRouter } from "storybook-addon-remix-react-router"
import { InviteMemberDialog } from "../InviteMemberDialog"
import { storyContact } from "./storyContact"

const meta: Meta<typeof InviteMemberDialog> = {
  component: InviteMemberDialog,
  decorators: [withRouter],
}

export default meta
type Story = StoryObj<typeof meta>

// STORIES

export const _InviteMemberDialog = {
  args: {
    contact: storyContact("herb"),
    invitationCode: "123456",
    isOpen: true,
  },
} as Story
