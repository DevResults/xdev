import { DayOfWeek, LocalDate } from "@js-joda/core"
import { dummyData } from "data/dummyData"
import { getSunday } from "lib/getSunday"
import { isWeekend } from "lib/isWeekend"
import { randomElement } from "lib/randomElement"
import { type TimeEntry, type Client, type Project } from "types/types"

type Inputs = {
  userIds: string[]
  projects: Project[]
  clients: Client[]
  startDate: LocalDate
  weekCount: number
}

export function generateTimeEntries(options: Inputs) {
  const { userIds, projects, clients, startDate, weekCount } = options

  const projectOut = projects.find(d => d.code.toLowerCase() === "out")

  const timeEntries: TimeEntry[] = []

  const workDays = getWorkDays(weekCount, startDate)
  console.log(`Generating time entries for ${workDays.length} days...`)

  let percentComplete = 0
  let dayIndex = 0
  for (const date of workDays) {
    const currentPercentComplete = Math.floor((dayIndex / workDays.length) * 10) * 10
    if (currentPercentComplete > percentComplete) {
      percentComplete = currentPercentComplete
      console.log(`${percentComplete}%`)
    }

    // generate hrs of timeEntries for each user
    for (const userId of userIds) {
      const userDayEntryCount = Math.ceil(Math.random() * 8)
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
          const project = randomElement(projects)
          timeEntries.push({
            id: `${date.toString()}-${userId}-${index}`,
            userId,
            date: date.toString(),
            projectId: project.code,
            durationMins: Math.ceil(60 * (8 / userDayEntryCount)),
            clientId: project.requiresClient ? randomElement(clients).code : undefined,
            description: randomElement(dummyData),
          })
        }
      }
    }

    dayIndex++
  }

  console.log("Done")
  return timeEntries
}

function getWorkDays(count: number, startDate: LocalDate = LocalDate.now()) {
  let weeks = 0
  const dates = []
  let date = getSunday(startDate)
  while (weeks < count) {
    date = date.plusDays(1)
    if (!isWeekend(date)) dates.push(date)
    if (date.dayOfWeek() === DayOfWeek.SATURDAY) weeks++
  }

  return dates
}
