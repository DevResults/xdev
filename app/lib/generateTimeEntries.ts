import { makeRandom } from "@herbcaudill/random"
import { type LocalDate } from "@js-joda/core"
import { dummyDones } from "data/dummyDones"
import type { Client } from "schema/Client"
import type { Project } from "schema/Project"
import { TimeEntry } from "schema/TimeEntry"
import type { Contact, ContactId } from "schema/Contact"
import { getWorkDays } from "./getWorkDays"
import { $ } from "./Effect"

export function generateTimeEntries({
  contacts,
  projects,
  clients,
  startDate,
  weekCount,
  seed = "1234",
}: Inputs) {
  const random = makeRandom(seed)

  const out = projects.find(d => d.code.toLowerCase() === "out")!

  const timeEntries: TimeEntry[] = []

  const workDays = getWorkDays(weekCount, startDate)

  const contactIds = contacts.map(c => c.id)

  let percentComplete = 0
  let dayIndex = 0
  for (const date of workDays) {
    const currentPercentComplete = Math.floor((dayIndex / workDays.length) * 10) * 10
    if (currentPercentComplete > percentComplete) percentComplete = currentPercentComplete

    // generate hrs of timeEntries for each contact
    for (const contactId of contactIds) {
      const contactDayEntryCount = random.integer(1, 8)
      if (contactDayEntryCount === 1) {
        // Single entry, take the day off :)
        const duration = 60 * 8
        timeEntries.push(
          new TimeEntry({
            contactId,
            date,
            project: out,
            input: `Out ${duration}mins`,
            duration,
            description: "Out",
          }),
        )
      } else {
        // create N entries for the day (with identical durations for simplicity)
        for (let index = 0; index < contactDayEntryCount; index++) {
          const project = random.pick(projects)
          const maybeClient = project.requiresClient ? { client: random.pick(clients) } : {}
          timeEntries.push(
            new TimeEntry({
              contactId,
              date,
              project,
              ...maybeClient,
              duration: Math.ceil(60 * (8 / contactDayEntryCount)),
              input: "",
              description: random.pick(dummyDones),
            }),
          )
        }
      }
    }

    dayIndex++
  }

  return timeEntries
}

type Inputs = {
  contacts: Contact[]
  projects: Project[]
  clients: Client[]
  startDate: LocalDate
  weekCount: number
  seed?: string
}
