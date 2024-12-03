import type { Meta, StoryObj } from "@storybook/react"
import { contacts } from "data/contacts"
import { projects } from "data/projects"
import { clients } from "data/clients"
import { userEvent, within } from "@storybook/test"
import { TimeEntryImporter } from "../TimeEntryImporter"

const meta: Meta<typeof TimeEntryImporter> = {
  title: "DevTools/HoursImporter",
  component: TimeEntryImporter,
  args: { contacts, clients, projects },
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
    await paste(
      canvasElement,
      "brent,2023-01-27,1.5,Tech Wealth: Bug Fixin,,Fixed data table import error",
      "brent,2023-01-27,1,Out,,",
    )
  },
}

export const OneError: Story = {
  async play({ canvasElement }) {
    await paste(
      canvasElement,
      "brent,2023-01-27,1h,Tech Wealth: Bug Fixin,,Fixed data table import error",
      "brent,2023-01-27,1,Out,,",
    )
  },
}

export const TwoErrors: Story = {
  async play({ canvasElement }) {
    await paste(
      canvasElement,
      "brent,2023-01-27,1.5,Tech Wealth: Bug Fixing,,Fixed data table import error",
      "brent,2023-01-27,1h,Out,,",
    )
  },
}
