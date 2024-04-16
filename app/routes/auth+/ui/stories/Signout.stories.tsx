import type { Meta, StoryObj } from "@storybook/react"
import { Signout } from "../Signout"

const meta: Meta<typeof Signout> = {
  component: Signout,
  parameters: { layout: "centered" },
}

export default meta
type Story = StoryObj<typeof meta>

// STORIES

export const Warning: Story = { args: { confirmed: false } }
export const Confirmed: Story = { args: { confirmed: true } }
