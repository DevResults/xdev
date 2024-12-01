import type { Meta } from "@storybook/react"
import { contacts } from "data/contacts"
import { DoneGenerator } from "../DoneGenerator"

const meta: Meta<typeof DoneGenerator> = {
  title: "DevTools/DoneGenerator",
  args: {
    contacts,
  },
  component: DoneGenerator,
}

export default meta

export const _DoneGenerator = {}
