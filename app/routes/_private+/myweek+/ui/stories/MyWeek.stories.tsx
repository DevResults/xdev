import { LocalDate } from "@js-joda/core"
import type { Meta, StoryObj } from "@storybook/react"
import { contacts } from "data/contacts"
import { getSunday } from "lib/getSunday"
import { generateDones } from "routes/_private+/dones+/lib/generateDones"
import { DoneEntry } from "schema/DoneEntry"
import { storyContact } from "ui/stories/util/storyContact"
import { MyWeek } from "../MyWeek"

const herb = storyContact("herb")

const meta = {
  title: "MyWeek/MyWeek",
  parameters: { layout: "fullscreen" },
  component: MyWeek,
  args: {
    self: herb,
    start: getSunday(LocalDate.parse("2024-11-07")),
    onAddDone() {},
    onUpdateDone() {},
    onDestroyDone() {},
  },
  decorators: [
    Story => (
      <div className="h-screen">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MyWeek>

export default meta
type Story = StoryObj<typeof meta>

export const NoDones: Story = {
  args: { dones: [] },
}

export const OneDone: Story = {
  args: {
    dones: [
      new DoneEntry({
        contactId: herb.id,
        date: LocalDate.parse("2024-11-07"),
        content: "Completed terabytes of coding and compiling",
      }),
    ],
  },
}

export const ManyDones: Story = {
  args: {
    dones: generateDones({
      today: LocalDate.parse("2024-11-09"),
      weeks: 1,
      productivity: 3,
      enthusiasm: 0.1,
      contacts,
    }).filter(d => d.contactId === herb.id),
  },
}
