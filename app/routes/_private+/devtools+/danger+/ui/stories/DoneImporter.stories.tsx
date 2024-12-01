import type { Meta, StoryObj } from "@storybook/react"
import { contacts } from "data/contacts"
import { userEvent, within } from "@storybook/test"
import { DoneImporter } from "../DoneImporter"

const meta: Meta<typeof DoneImporter> = {
  title: "DevTools/DoneImporter",
  component: DoneImporter,
  args: { contacts },
}

export default meta
type Story = StoryObj<typeof meta>

const join = (...lines: string[]) => lines.join("\n")

export const Empty: Story = {}

export const NoErrors: Story = {
  args: {},
  async play({ canvasElement }) {
    const canvas = within(canvasElement)
    const input = canvas.getByRole("textbox")
    await userEvent.type(input, join("herb, 2024-11-30, adsf", "herb, 2024-11-30, qrs"))
  },
}
