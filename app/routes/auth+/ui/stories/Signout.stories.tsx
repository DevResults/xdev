import type { Meta, StoryObj } from "@storybook/react"
import { withRouter } from "storybook-addon-remix-react-router"
import { Signout } from "../Signout"
import { CenterOnScreen } from "ui/CenterOnScreen"

const meta: Meta<typeof Signout> = {
  component: Signout,
  decorators: [
    withRouter,
    Story => (
      <CenterOnScreen>
        <Story />
      </CenterOnScreen>
    ),
  ],
}

export default meta
type Story = StoryObj<typeof meta>

// STORIES

export const Warning: Story = { args: { confirmed: false } }
export const Confirmed: Story = { args: { confirmed: true } }
