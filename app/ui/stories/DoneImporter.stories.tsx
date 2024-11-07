import type { Meta, StoryObj } from "@storybook/react"
import { contacts } from "data/contacts"
import { DoneImporter } from "ui/DoneImporter"

const meta: Meta<typeof DoneImporter> = {
  title: "Dones/Dialogs/DoneImporter",
  component: DoneImporter,
}

export default meta
type Story = StoryObj<typeof meta>

export const _DoneImporter: Story = {
  args: { defaultOpen: true, contacts },
}
