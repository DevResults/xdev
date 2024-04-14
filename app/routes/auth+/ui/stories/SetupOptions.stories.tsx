import type { Meta, StoryObj } from "@storybook/react"
import { withRouter } from "storybook-addon-remix-react-router"
import { SetupOptions } from "../SetupOptions"
import { CenterOnScreen } from "ui/CenterOnScreen"

const meta: Meta<typeof SetupOptions> = {
  component: SetupOptions,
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

export const _SetupOptions: Story = { args: { confirmed: false } }
