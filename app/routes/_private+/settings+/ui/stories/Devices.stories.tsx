import type { Meta, StoryObj } from "@storybook/react"
import { Devices } from "../Devices"
import { createDevice } from "context/auth/createDevice"

const meta: Meta<typeof Devices> = {
  component: Devices,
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
