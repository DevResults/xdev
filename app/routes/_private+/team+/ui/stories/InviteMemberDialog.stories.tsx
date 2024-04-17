import type { Meta, StoryObj } from "@storybook/react"
import { InviteMemberDialog } from "../InviteMemberDialog"
import { storyContact } from "ui/stories/util/storyContact"

const meta: Meta<typeof InviteMemberDialog> = {
  component: InviteMemberDialog,
}

export default meta
type Story = StoryObj<typeof meta>

export const _InviteMemberDialog = {
  args: {
    contact: storyContact("herb"),
    invitationCode: "123456",
    defaultOpen: true,
  },
} as Story
