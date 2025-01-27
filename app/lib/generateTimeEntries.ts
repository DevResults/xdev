import { makeRandom } from "@herbcaudill/random"
import { type LocalDate } from "@js-joda/core"
import { dummyDones } from "data/dummyDones"
import type { Client } from "schema/Client"
import type { Contact } from "schema/Contact"
import { reconstructInput, type Project } from "schema/Project"
import { TimeEntry } from "schema/TimeEntry"
import { getWorkDays } from "./getWorkDays"

export function generateTimeEntries({
  contacts,
  projects,
  clients,
  startDate,
  weekCount,
  seed = "1234",
}: Inputs) {
  const startTime = performance.now()

  const random = makeRandom(seed)

  const OUT = projects.find(d => d.code.toLowerCase() === "out")!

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
      if (random.probability(0.15)) {
        // take the day off :)
        const duration = 60 * 8
        timeEntries.push(
          new TimeEntry({
            contactId,
            date,
            project: OUT,
            duration,
            input: `Out ${duration}mins`,
          }),
        )
      } else {
        const todaysTotal = random.integer(28, 36) * 15 // between 7 and 9 hours
        let totalDuration = 0
        while (totalDuration < todaysTotal) {
          const duration = Math.min(random.integer(1, 32) * 15, todaysTotal - totalDuration)
          const project = random.pick(projects)
          const maybeClient = project.requiresClient ? { client: random.pick(clients) } : {}
          const description = random.probability(0.05) ? random.pick(dummyDones) : ""
          const input = reconstructInput({
            durationInHours: duration / 60,
            project: project.fullCode,
            client: maybeClient.client?.code,
            description,
          })
          timeEntries.push(
            new TimeEntry({
              contactId,
              date,
              project,
              ...maybeClient,
              duration,
              input,
              description,
            }),
          )
          totalDuration += duration
        }
      }
    }

    dayIndex++
  }

  const endTime = performance.now()
  const elapsedMs = Math.round(endTime - startTime)
  // console.log(`generated ${timeEntries.length} time entries in ${elapsedMs}ms`)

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
