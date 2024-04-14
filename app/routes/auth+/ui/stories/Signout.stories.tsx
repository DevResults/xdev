import type { Meta, StoryObj } from "@storybook/react"
import { withRouter } from "storybook-addon-remix-react-router"
import { SignoutWarning } from "../SignoutWarning"

const meta: Meta<typeof SignoutWarning> = {
  component: SignoutWarning,
  args: {
    onConfirm: () => {},
  },
  decorators: [withRouter],
}

export default meta
type Story = StoryObj<typeof meta>

// STORIES

export const Warning: Story = {}
