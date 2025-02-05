import { LocalDate } from "@js-joda/core"
import type { Decorator, Meta, StoryObj } from "@storybook/react"
import { clients } from "data/clients"
import { fakeExtendedContacts as contacts } from "data/contacts"
import { projects } from "data/projects"
import { E } from "lib/Effect"
import { generateTimeEntries } from "lib/generateTimeEntries"
import MockDate from "mockdate"
import { ContactCollection } from "schema/ContactCollection"
import { ProjectCollection } from "schema/ProjectCollection"
import { TimeEntry } from "schema/TimeEntry"
import { TimeEntryCollection } from "schema/TimeEntryCollection"
import { HoursReport } from "../HoursReport"

const resetDate: Decorator = Story => {
  MockDate.reset()
  return <Story />
}

const setDate =
  (date: string): Decorator =>
  Story => {
    MockDate.set(new Date(date))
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
      <div className="h-screen p-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HoursReport>

export default meta
type Story = StoryObj<typeof meta>

const projectCollection = new ProjectCollection(projects)

const makeStory = ({
  today,
  weekCount,
  procrastinators = [],
  entries = weekCount ?
    generateTimeEntries({
      clients,
      contacts,
      projects,
      startDate: LocalDate.parse("2024-01-01"),
      weekCount,
      procrastinators,
      omit: ["Colleen"],
    })
  : [],
}: {
  today: string
  entries?: TimeEntry[]
  weekCount?: number
  procrastinators?: string[]
}): Story => {
  return {
    args: {
      timeEntries: new TimeEntryCollection(entries),
    },
    decorators: [setDate(today)],
  }
}

export const Empty = makeStory({ today: LocalDate.now().toString(), entries: [] })

export const OneEntry = makeStory({
  today: "2024-01-07",
  entries: [
    new TimeEntry({
      contactId: contacts[0].id,
      date: LocalDate.parse("2024-01-07"),
      duration: 60,
      project: E.runSync(projectCollection.effect.findBy("code", "Out"))[0],
      input: "1h #out",
    }),
  ],
})

export const January = makeStory({ today: "2024-01-07", weekCount: 2 })

export const July = makeStory({
  today: "2024-07-13",
  weekCount: 29,
  procrastinators: ["Herb", "Aasit"],
})

export const December = makeStory({
  today: "2024-12-31",
  weekCount: 53,
  procrastinators: ["Herb", "Aasit"],
})
