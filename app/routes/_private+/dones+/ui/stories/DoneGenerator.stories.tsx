import type { Meta } from "@storybook/react"
import { DoneGenerator } from "../DoneGenerator"

const meta: Meta<typeof DoneGenerator> = { component: DoneGenerator }

export default meta

export const _DoneGenerator = { args: { defaultOpen: true } }
