import type { Meta, StoryObj } from "@storybook/react"
import { DeviceList } from "../DeviceList"
import { createDevice } from "context/auth/createDevice"

const meta: Meta<typeof DeviceList> = {
  component: DeviceList,
  parameters: {
    layout: "padded",
    controls: { disable: true },
  },
}

export default meta
type Story = StoryObj<typeof meta>

// STORIES

export const OneDevice: Story = {
  args: {
    devices: [createDevice("herb")],
  },
}
