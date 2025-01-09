import { LocalDate } from "@js-joda/core"
import type { Meta, StoryObj } from "@storybook/react"
import { contacts } from "data/contacts"
import { generateDones } from "lib/generateDones"
import { getSunday } from "lib/getSunday"
import { DoneEntry } from "schema/DoneEntry"
import { DoneEntryCollection } from "schema/DoneEntryCollection"
import { TimeEntryCollection } from "schema/TimeEntryCollection"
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
  args: {
    doneEntries: new DoneEntryCollection([]),
    timeEntries: new TimeEntryCollection([]),
  },
}

export const OneDone: Story = {
  args: {
    doneEntries: new DoneEntryCollection([
      new DoneEntry({
        contactId: herb.id,
        date: LocalDate.parse("2024-11-07"),
        content: "Completed terabytes of coding and compiling",
      }),
    ]),
    timeEntries: new TimeEntryCollection([]),
  },
}

export const ManyDones: Story = {
  args: {
    doneEntries: new DoneEntryCollection(
      generateDones({
        today: LocalDate.parse("2024-11-09"),
        weeks: 1,
        productivity: 3,
        enthusiasm: 0.1,
        contacts,
      }).filter(d => d.contactId === herb.id),
    ),
    timeEntries: new TimeEntryCollection([]),
  },
}
