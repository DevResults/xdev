import type { Meta, StoryObj } from "@storybook/react"
import { contacts } from "data/contacts"
import { userEvent, within } from "@storybook/test"
import { DoneEntryImporter } from "../DoneEntryImporter"

const meta: Meta<typeof DoneEntryImporter> = {
  title: "DevTools/DoneImporter",
  component: DoneEntryImporter,
  args: { contacts },
}

export default meta
type Story = StoryObj<typeof meta>

const join = (...lines: string[]) => lines.join("\n")

export const Empty: Story = {}

const paste = async (canvasElement: HTMLElement, ...text: string[]) => {
  const canvas = within(canvasElement)
  const input = canvas.getByRole("textbox")
  await userEvent.click(input)
  await userEvent.paste(join(...text))
}

export const NoErrors: Story = {
  async play({ canvasElement }) {
    await paste(canvasElement, "herb, 2024-11-30, adsf", "herb, 2024-11-30, qrs")
  },
}

export const OneError: Story = {
  async play({ canvasElement }) {
    await paste(canvasElement, "alice, 2024-11-30, adsf", "herb, 2024-11-30, qrs")
  },
}

export const TwoErrors: Story = {
  async play({ canvasElement }) {
    await paste(canvasElement, "alice, 2024-11-30, adsf", "herb, 2024-11-42, qrs")
  },
}
