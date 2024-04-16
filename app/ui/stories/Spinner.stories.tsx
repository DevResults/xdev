import type { Meta, StoryObj } from "@storybook/react"
import { Spinner } from "../Spinner"
import { storyContact } from "./storyContact"

const meta = {
  component: Spinner,
  parameters: { layout: "centered" },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const OnDark: Story = {
  args: { onDark: true },
  decorators: [
    Story => (
      <div className="rounded-lg bg-primary-500 p-12">
        <Story />
      </div>
    ),
  ],
}
