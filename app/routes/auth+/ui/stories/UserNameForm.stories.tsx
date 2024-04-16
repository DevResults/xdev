import type { Meta, StoryObj } from "@storybook/react"
import { UserNameForm } from "../UserNameForm"

const meta: Meta<typeof UserNameForm> = {
  component: UserNameForm,
  parameters: { layout: "centered" },
  args: { onSubmit: () => {} },
}

export default meta
type Story = StoryObj<typeof meta>

// STORIES

export const Empty: Story = { args: { userName: "" } }
export const WithName: Story = { args: { userName: "Ritika" } }
