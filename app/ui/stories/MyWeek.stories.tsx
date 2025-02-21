import { LocalDate } from "@js-joda/core"
import type { Meta, StoryObj } from "@storybook/react"
import { clients } from "data/clients"
import { contacts } from "data/contacts"
import { projects } from "data/projects"
import { generateDones } from "lib/generateDones"
import { generateTimeEntries } from "lib/generateTimeEntries"
import { getSunday } from "lib/getSunday"
import { ClientCollection } from "schema/ClientCollection"
import { DoneEntry } from "schema/DoneEntry"
import { DoneEntryCollection } from "schema/DoneEntryCollection"
import { ProjectCollection } from "schema/ProjectCollection"
import { TimeEntry } from "schema/TimeEntry"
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
    projects: new ProjectCollection(projects),
    clients: new ClientCollection(clients),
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

export const Empty: Story = {
  args: {
    doneEntries: new DoneEntryCollection([]),
    timeEntries: new TimeEntryCollection([]),
  },
}

export const Partial: Story = {
  args: {
    doneEntries: new DoneEntryCollection([
      new DoneEntry({
        contactId: herb.id,
        date: LocalDate.parse("2024-11-07"),
        content: "Completed terabytes of coding and compiling",
      }),
    ]),
    timeEntries: new TimeEntryCollection([
      new TimeEntry({
        contactId: herb.id,
        date: LocalDate.parse("2024-11-07"),
        duration: 8 * 60,
        project: projects.find(p => p.code === "Out")!,
        input: "8h #out",
      }),
    ]),
  },
}

export const Full: Story = {
  args: {
    doneEntries: new DoneEntryCollection(
      generateDones({
        today: LocalDate.parse("2024-11-09"),
        weeks: 1,
        productivity: 2,
        enthusiasm: 0.1,
        contacts,
      }).filter(d => d.contactId === herb.id),
    ),
    timeEntries: new TimeEntryCollection(
      generateTimeEntries({
        clients,
        contacts,
        projects,
        startDate: LocalDate.parse("2024-11-09"),
        weekCount: 3,
      }).filter(t => t.contactId === herb.id),
    ),
  },
}
