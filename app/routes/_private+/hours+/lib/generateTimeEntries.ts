import { makeRandom } from "@herbcaudill/random"
import { type LocalDate } from "@js-joda/core"
import { dummyData } from "data/dummyData"
import { type Client, type Project, type TimeEntry } from "types/types"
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

  const projectOut = projects.find(d => d.code.toLowerCase() === "out")

  const timeEntries: TimeEntry[] = []

  const workDays = getWorkDays(weekCount, startDate)
  // console.log(`Generating time entries for ${workDays.length} days...`)

  let percentComplete = 0
  let dayIndex = 0
  for (const date of workDays) {
    const currentPercentComplete = Math.floor((dayIndex / workDays.length) * 10) * 10
    if (currentPercentComplete > percentComplete) {
      percentComplete = currentPercentComplete
      // console.log(`${percentComplete}%`)
    }

    // generate hrs of timeEntries for each user
    for (const userId of userIds) {
      const userDayEntryCount = random.integer(1, 8)
      if (userDayEntryCount === 1) {
        // Single entry, take the day off :)
        timeEntries.push({
          id: `${date.toString()}-${userId}-0`,
          userId,
          date: date.toString(),
          projectId: projectOut?.code ?? "out",
          durationMins: 60 * 8,
          description: "Out",
        })
      } else {
        // create N entries for the day (with identical durations for simplicity)
        for (let index = 0; index < userDayEntryCount; index++) {
          const project = random.pick(projects)
          timeEntries.push({
            id: `${date.toString()}-${userId}-${index}`,
            userId,
            date: date.toString(),
            projectId: project.code,
            durationMins: Math.ceil(60 * (8 / userDayEntryCount)),
            clientId: project.requiresClient ? random.pick(clients).code : undefined,
            description: random.pick(dummyData),
          })
        }
      }
    }

    dayIndex++
  }

  // console.log("Done")
  return timeEntries
}

type Inputs = {
  userIds: string[]
  projects: Project[]
  clients: Client[]
  startDate: LocalDate
  weekCount: number
  seed?: string
}
