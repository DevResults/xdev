import type { Meta, StoryObj } from "@storybook/react"
import { UserNameForm } from "../UserNameForm"
import { userEvent, within } from "@storybook/test"
import { CenteredDecorator } from "ui/stories/util/CenteredDecorator"

const meta: Meta<typeof UserNameForm> = {
  component: UserNameForm,
  args: { onSubmit: () => {} },
  decorators: [CenteredDecorator],
}

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = { args: { userName: "" } }

export const WithName: Story = { args: { userName: "Ritika" } }

export const WithInvalidName: Story = {
  args: { userName: "R" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole("button")
    await userEvent.click(button)
  },
}
