import type { Meta, StoryObj } from "@storybook/react"
import { withRouter } from "storybook-addon-remix-react-router"
import { DoneGenerator } from "../DoneGenerator"

const meta: Meta<typeof DoneGenerator> = {
  component: DoneGenerator,
  decorators: [withRouter],
}

export default meta
type Story = StoryObj<typeof meta>

export const _DoneGenerator = {
  args: { defaultOpen: true },
} as Story
