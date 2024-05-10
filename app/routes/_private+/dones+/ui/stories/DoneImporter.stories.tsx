import type { Meta, StoryObj } from "@storybook/react"
import { CONTACTS } from "data/contacts"
import { DoneImporter } from "../DoneImporter"

const meta: Meta<typeof DoneImporter> = {
  component: DoneImporter,
}

export default meta
type Story = StoryObj<typeof meta>

export const _DoneImporter: Story = {
  args: { defaultOpen: true, contacts: CONTACTS },
}
