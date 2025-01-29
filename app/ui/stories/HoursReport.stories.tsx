import { LocalDate } from "@js-joda/core"
import type { Decorator, Meta, StoryObj } from "@storybook/react"
import { clients } from "data/clients"
import { fakeExtendedContacts as contacts } from "data/contacts"
import { projects } from "data/projects"
import { generateTimeEntries } from "lib/generateTimeEntries"
import MockDate from "mockdate"
import { ContactCollection } from "schema/ContactCollection"
import { TimeEntryCollection } from "schema/TimeEntryCollection"
import { HoursReport } from "../HoursReport"

const resetDate: Decorator = Story => {
  MockDate.reset()
  return <Story />
}

const setDate =
  (date: Date): Decorator =>
  Story => {
    MockDate.set(date)
    return <Story />
  }

const meta = {
  title: "Hours/HoursReport",
  parameters: { layout: "fullscreen" },
  component: HoursReport,
  args: {
    year: 2024,
    contacts: new ContactCollection(contacts),
  },
  decorators: [
    resetDate,
    Story => (
      <div className="h-screen">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HoursReport>

export default meta
type Story = StoryObj<typeof meta>

export const January: Story = {
  args: {
    timeEntries: new TimeEntryCollection(
      generateTimeEntries({
        clients,
        contacts,
        projects,
        startDate: LocalDate.parse("2024-01-01"),
        weekCount: 2,
        omit: ["Colleen"],
      }),
    ),
  },
  decorators: [setDate(new Date(2024, 0, 7))], // jan 7
}

export const July: Story = {
  args: {
    timeEntries: new TimeEntryCollection(
      generateTimeEntries({
        clients,
        contacts,
        projects,
        startDate: LocalDate.parse("2024-01-01"),
        weekCount: 29,
        procrastinators: ["Herb", "Aasit"],
        omit: ["Colleen"],
      }),
    ),
  },
  decorators: [setDate(new Date(2024, 6, 13))], // july 13
}

export const December: Story = {
  args: {
    timeEntries: new TimeEntryCollection(
      generateTimeEntries({
        clients,
        contacts,
        projects,
        startDate: LocalDate.parse("2024-01-01"),
        weekCount: 53,
        omit: ["Colleen"],
      }),
    ),
  },
  decorators: [setDate(new Date(2024, 11, 31))], // dec 31
}
