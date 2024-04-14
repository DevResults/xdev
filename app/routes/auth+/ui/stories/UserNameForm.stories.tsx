import type { Meta, StoryObj } from "@storybook/react"
import { withRouter } from "storybook-addon-remix-react-router"
import { UserNameForm } from "../UserNameForm"
import { CenterOnScreen } from "ui/CenterOnScreen"

const meta: Meta<typeof UserNameForm> = {
  component: UserNameForm,
  args: {
    onSubmit: () => {},
  },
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

export const Empty: Story = { args: { userName: "" } }
export const WithName: Story = { args: { userName: "Ritika" } }
