import { LocalDate } from "@js-joda/core"
import { clients } from "data/clients"
import { contacts } from "data/contacts"
import { projects } from "data/projects"
import type { TimeEntry } from "schema/TimeEntry"
import { bench, describe } from "vitest"
import { TimeEntryView } from "../TimeEntryView"
import { generateTimeEntries } from "../generateTimeEntries"

const generateData = (years: number) =>
  generateTimeEntries({
    clients,
    contactIds: contacts.slice(0, 5).map(d => d.id),
    projects,
    startDate: LocalDate.now(),
    weekCount: 52 * years,
    seed: "TimeEntryView.benchmark",
  })

const data1year = generateData(1)
const data5year = generateData(5)
const data10year = generateData(10)
const data20year = generateData(20)

describe("getSundays", () => {
  const doWork = (data: TimeEntry[]) => {
    const view = new TimeEntryView(data)
    const _sundays = view.getSundays()
  }

  bench("1 year", async () => doWork(data1year))
  bench("5 years", async () => doWork(data5year))
  bench("10 years", async () => doWork(data10year))
  bench("20 years", async () => doWork(data20year))
})

describe("byWeek", () => {
  const doWork = (data: TimeEntry[]) => {
    const view = new TimeEntryView(data)
    const sundays = view.getSundays()
    const _week1 = view.byWeek(sundays[0])
  }

  bench("1 year", async () => doWork(data1year))
  bench("5 years", async () => doWork(data5year))
  bench("10 years", async () => doWork(data10year))
  bench("20 years", async () => doWork(data20year))
})

describe("fluent queries", () => {
  const doWork = (data: TimeEntry[]) => {
    const view = new TimeEntryView(data)
    const sundays = view.getSundays()

    const week1 = view.byWeek(sundays[0])
    const _herbWeek1 = week1.byContact("herb").entries
    const _leslieWeek1 = week1.byContact("leslie").entries
    const week2 = view.byWeek(sundays[1])
    const _herbWeek2 = week2.byContact("herb").entries
    const _leslieWeek2 = week2.byContact("leslie").entries
  }

  bench("1 year", async () => doWork(data1year))
  bench("5 years", async () => doWork(data5year))
  bench("10 years", async () => doWork(data10year))
  bench("20 years", async () => doWork(data20year))
})
