import type { Meta, StoryObj } from "@storybook/react"
import { InviteDeviceDialog } from "../InviteDeviceDialog"

const meta: Meta<typeof InviteDeviceDialog> = {
  title: "Settings/Devices/Dialogs/InviteDeviceDialog",
  component: InviteDeviceDialog,
}

export default meta
type Story = StoryObj<typeof meta>

export const _InviteDeviceDialog: Story = {
  args: {
    invitationCode: "abcd1234",
    defaultOpen: true,
  },
}
