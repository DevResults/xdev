import { LocalDate } from "@js-joda/core"
import type { Meta, StoryObj } from "@storybook/react"
import { getSunday } from "lib/getSunday"
import type { DoneEntryId } from "schema/DoneEntry"
import { CalendarWeek } from "ui/CalendarWeek"
import { storyContact } from "./util/storyContact"

const herb = storyContact("herb")
const ritika = storyContact("ritika")

const meta = {
  title: "MyWeek/CalendarWeek",
  parameters: { layout: "fullscreen" },
  component: CalendarWeek,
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
} satisfies Meta<typeof CalendarWeek>

export default meta
type Story = StoryObj<typeof meta>

export const Empty: Story = {
  args: { dones: [] },
}

export const WithDones: Story = {
  args: {
    dones: [
      {
        id: "1" as DoneEntryId,
        contactId: herb.id,
        date: LocalDate.parse("2024-11-07"),
        content: "Wrote a story",
        likes: [],
        timestamp: new Date(),
      },
      {
        id: "2" as DoneEntryId,
        contactId: herb.id,
        date: LocalDate.parse("2024-11-07"),
        content: "Wrote another story",
        likes: [ritika.id],
        timestamp: new Date(),
      },
    ],
  },
}
