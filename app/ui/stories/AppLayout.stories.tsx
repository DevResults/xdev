import type { Meta, StoryObj } from "@storybook/react"
import { AppLayout } from "../layouts/AppLayout"
import { storyContact } from "./util/storyContact"
import { SecondaryNav } from "ui/SecondaryNav"

const meta = {
  parameters: {
    layout: "fullscreen",
  },
  args: {
    self: storyContact("herb"),
  },

  component: AppLayout,
} satisfies Meta<typeof AppLayout>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = { args: { children: null } }

export const WithTopNav: Story = {
  args: {
    children: (
      <SecondaryNav
        heading="Test"
        items={[
          { to: `/one`, label: "One" },
          { to: `/two`, label: "Two" },
        ]}
      />
    ),
  },
}
