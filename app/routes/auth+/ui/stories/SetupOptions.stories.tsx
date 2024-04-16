import type { Meta, StoryObj } from "@storybook/react"
import { SetupOptions } from "../SetupOptions"

const meta: Meta<typeof SetupOptions> = {
  component: SetupOptions,
}

export default meta
type Story = StoryObj<typeof meta>

// STORIES

export const _SetupOptions: Story = { args: { confirmed: false } }
