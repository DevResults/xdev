import type { Meta } from "@storybook/react"
import { contacts } from "data/contacts"
import { TimeEntryGenerator } from "../TimeEntryGenerator"

const meta: Meta<typeof TimeEntryGenerator> = {
  title: "DevTools/TimeEntryGenerator",
  args: {
    contacts,
  },
  component: TimeEntryGenerator,
}

export default meta

export const _TimeEntryGenerator = {}
