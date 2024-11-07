import type { Meta, StoryObj } from "@storybook/react"
import { clients } from "data/clients"
import { contacts } from "data/contacts"
import { projects } from "data/projects"
import { TimeEntryImporter } from "../TimeEntryImporter"

const meta: Meta<typeof TimeEntryImporter> = {
  title: "Hours/Dialogs/TimeEntryImporter",
  component: TimeEntryImporter,
}

export default meta
type Story = StoryObj<typeof meta>

export const _TimeEntryImporter: Story = {
  args: { defaultOpen: true, clients, contacts, projects },
}
