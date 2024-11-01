import { makeRandom } from "@herbcaudill/random"
import { type LocalDate } from "@js-joda/core"
import { dummyDones } from "data/dummyDones"
import type { Client } from "schema/Client"
import type { Project } from "schema/Project"
import { TimeEntry } from "schema/TimeEntry"
import type { UserId } from "schema/User"
import { getWorkDays } from "./getWorkDays"

export function generateTimeEntries({
  userIds,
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
  // console.log(`Generating time entries for ${workDays.length} days...`)

  let percentComplete = 0
  let dayIndex = 0
  for (const date of workDays) {
    const currentPercentComplete = Math.floor((dayIndex / workDays.length) * 10) * 10
    if (currentPercentComplete > percentComplete) percentComplete = currentPercentComplete

    // generate hrs of timeEntries for each user
    for (const userId of userIds) {
      const userDayEntryCount = random.integer(1, 8)
      if (userDayEntryCount === 1) {
        // Single entry, take the day off :)
        const duration = 60 * 8
        timeEntries.push(
          new TimeEntry({
            userId,
            date,
            project: out,
            input: `Out ${duration}mins`,
            duration,
            description: "Out",
          }),
        )
      } else {
        // create N entries for the day (with identical durations for simplicity)
        for (let index = 0; index < userDayEntryCount; index++) {
          const project = random.pick(projects)
          const maybeClient = project.requiresClient ? { client: random.pick(clients) } : {}
          timeEntries.push({
            userId,
            date,
            project,
            ...maybeClient,
            duration: Math.ceil(60 * (8 / userDayEntryCount)),
            input: ""
            description: random.pick(dummyDones),
          })
        }
      }
    }

    dayIndex++
  }

  return timeEntries
}

type Inputs = {
  userIds: UserId[]
  projects: Project[]
  clients: Client[]
  startDate: LocalDate
  weekCount: number
  seed?: string
}
