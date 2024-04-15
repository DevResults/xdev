import type { Meta, StoryObj } from "@storybook/react"
import { withRouter } from "storybook-addon-remix-react-router"
import { DoneImporter } from "../DoneImporter"

const meta: Meta<typeof DoneImporter> = {
  component: DoneImporter,
  decorators: [withRouter],
}

export default meta
type Story = StoryObj<typeof meta>

export const _DoneImporter = {
  args: { defaultOpen: true },
} as Story
