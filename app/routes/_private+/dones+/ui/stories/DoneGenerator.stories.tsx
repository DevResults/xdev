import type { Meta } from "@storybook/react"
import { contacts } from "data/contacts"
import { DoneGenerator } from "../DoneGenerator"

const meta: Meta<typeof DoneGenerator> = {
  title: "Dones/Dialogs/DoneGenerator",
  component: DoneGenerator,
}

export default meta

export const _DoneGenerator = {
  args: {
    defaultOpen: true,
    contacts,
  },
}
