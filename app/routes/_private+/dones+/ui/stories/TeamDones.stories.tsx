import { LocalDate } from "@js-joda/core"
import type { Meta, StoryObj } from "@storybook/react"
import { contacts } from "data/contacts"
import { storyContact } from "ui/stories/util/storyContact"
import { generateDones } from "../../lib/generateDones"
import { TeamDones } from "../TeamDones"

const meta: Meta<typeof TeamDones> = {
  title: "Dones/TeamDones",
  component: TeamDones,
}

export default meta
type Story = StoryObj<typeof meta>

const dones = generateDones({
  today: LocalDate.parse("2024-11-08"),
  weeks: 1,
  productivity: 0.5,
  enthusiasm: 0.5,
  contacts,
})

export const _TeamDones: Story = {
  args: {
    contacts,
    dones,
    self: storyContact("herb"),
  },
}
