import type { Meta, StoryObj } from "@storybook/react"
import { DoneImporter } from "../DoneImporter"

const meta: Meta<typeof DoneImporter> = {
  component: DoneImporter,
}

export default meta
type Story = StoryObj<typeof meta>

export const _DoneImporter = {
  args: { defaultOpen: true },
} as Story
