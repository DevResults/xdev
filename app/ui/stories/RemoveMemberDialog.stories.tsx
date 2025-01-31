import type { Meta, StoryObj } from "@storybook/react"
import { storyContact } from "ui/stories/util/storyContact"
import { RemoveMemberDialog } from "../RemoveMemberDialog"

const meta: Meta<typeof RemoveMemberDialog> = {
  title: "Settings/Members/Dialogs/RemoveMemberDialog",
  component: RemoveMemberDialog,
}

export default meta
type Story = StoryObj<typeof meta>

export const _RemoveMemberDialog: Story = {
  args: {
    contact: storyContact("herb"),
    defaultOpen: true,
  },
}
