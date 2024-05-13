import { type Invitation } from "@localfirst/auth"
import type { Meta, StoryObj } from "@storybook/react"
import { storyContact } from "ui/stories/util/storyContact"
import { InvitationDialog } from "../InvitationDialog"

const meta: Meta<typeof InvitationDialog> = {
  component: InvitationDialog,
}

export default meta
type Story = StoryObj<typeof meta>

const invitation = {}

export const _InvitationDialog: Story = {
  args: {
    contact: storyContact("herb"),
    invitation: invitation as Invitation,
    defaultOpen: true,
  },
}
