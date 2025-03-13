import type { Meta, StoryObj } from "@storybook/react"
import { storyContact } from "ui/stories/util/storyContact"
import { RevokeInvitationDialog } from "../RevokeInvitationDialog"

const meta: Meta<typeof RevokeInvitationDialog> = {
  title: "Settings/Members/Dialogs/RevokeInvitationDialog",
  component: RevokeInvitationDialog,
}

export default meta
type Story = StoryObj<typeof meta>

const invitation = {}

export const _RevokeInvitationDialog: Story = {
  args: {
    contact: storyContact("herb"),
    invitation,
    defaultOpen: true,
  },
}
