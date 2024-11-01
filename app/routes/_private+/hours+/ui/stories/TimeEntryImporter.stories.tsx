import type { Meta, StoryObj } from "@storybook/react"
import { CLIENTS } from "data/clients"
import { contacts } from "data/contacts"
import { PROJECTS } from "data/projects"
import { TimeEntryImporter } from "../TimeEntryImporter"

const meta: Meta<typeof TimeEntryImporter> = {
  component: TimeEntryImporter,
}

export default meta
type Story = StoryObj<typeof meta>

export const _TimeEntryImporter: Story = {
  args: { defaultOpen: true, clients: CLIENTS, contacts: contacts, projects: PROJECTS },
}
