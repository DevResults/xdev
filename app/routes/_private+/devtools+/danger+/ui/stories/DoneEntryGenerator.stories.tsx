import type { Meta } from "@storybook/react"
import { contacts } from "data/contacts"
import { DoneEntryGenerator } from "../DoneEntryGenerator"

const meta: Meta<typeof DoneEntryGenerator> = {
  title: "DevTools/DoneGenerator",
  args: {
    contacts,
  },
  component: DoneEntryGenerator,
}

export default meta

export const _DoneGenerator = {}
