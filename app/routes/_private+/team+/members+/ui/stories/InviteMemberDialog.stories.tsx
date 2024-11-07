import type { Meta, StoryObj } from "@storybook/react"
import { storyContact } from "ui/stories/util/storyContact"
import { InviteMemberDialog } from "../InviteMemberDialog"

const meta: Meta<typeof InviteMemberDialog> = {
  title: "Settings/Members/Dialogs/InviteMemberDialog",
  component: InviteMemberDialog,
}

export default meta
type Story = StoryObj<typeof meta>

export const _InviteMemberDialog: Story = {
  args: {
    contact: storyContact("herb"),
    invitationCode: "123456",
    defaultOpen: true,
  },
}
