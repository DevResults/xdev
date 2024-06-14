import { describe, expect, test } from "vitest"
import { LocalDate } from "@js-joda/core"
import { getSunday } from "lib/getSunday"
import { type TimeEntry } from "types/types"
import timeEntryData from "../../../../../data/generated/time-entries-6w.json"
import { TimeEntryView } from "../TimeEntryView"

describe("TimeEntryView", () => {
  test("byWeek", () => {
    const view = new TimeEntryView(timeEntryData as TimeEntry[])
    const sunday = getSunday(LocalDate.parse("2024-04-08"))
    const actual = view.byWeek(sunday.toString())

    expect(actual.entries()).toHaveLength(127)
  })

  test("byUser", () => {
    const view = new TimeEntryView(timeEntryData as TimeEntry[])
    const actual = view.byUser("herb")

    expect(actual.entries()).toHaveLength(136)
  })

  test("byYear", () => {
    const sampleData: TimeEntry[] = [
      {
        id: "2023-05-17-leslie-0",
        userId: "leslie",
        date: "2023-05-17",
        projectId: "Tech wealth: Bug fixin",
        durationMins: 160,
      },
      {
        id: "2023-05-17-leslie-1",
        userId: "leslie",
        date: "2023-05-17",
        projectId: "Support: Setup",
        durationMins: 160,
      },
      {
        id: "2024-05-17-leslie-2",
        userId: "leslie",
        date: "2024-05-17",
        projectId: "Support: Ongoing",
        durationMins: 160,
      },
      {
        id: "2024-05-17-leslie-3",
        userId: "leslie",
        date: "2024-05-17",
        projectId: "Support: Ongoing",
        durationMins: 160,
      },
    ]
    const view = new TimeEntryView(sampleData)
    const actual = view.byYear(2023)

    expect(actual.entries()).toHaveLength(2)
  })

  test("getSundays", () => {
    const view = new TimeEntryView(timeEntryData as TimeEntry[])
    const actual = view.getSundays()

    expect(actual).toHaveLength(6)
    expect(actual[0].toString()).toEqual("2024-04-07")
    expect(actual[5].toString()).toEqual("2024-05-12")
  })

  test("getUsers", () => {
    const view = new TimeEntryView(timeEntryData as TimeEntry[])
    const actual = view.getUsers()

    expect(actual).toHaveLength(5)
    expect(actual[0]).toEqual("herb")
    expect(actual[1]).toEqual("shane")
    expect(actual[2]).toEqual("brent")
    expect(actual[3]).toEqual("leslie")
    expect(actual[4]).toEqual("ritika")
  })

  test("fluent queries", () => {
    const view = new TimeEntryView(timeEntryData as TimeEntry[])
    const sundays = view.getSundays()

    const week1 = view.byWeek(sundays[0].toString())
    const herbWeek1Entries = week1.byUser("herb").entries()
    const leslie1Entries = week1.byUser("leslie").entries()

    expect(herbWeek1Entries).toHaveLength(18)
    expect(leslie1Entries).toHaveLength(21)

    const week2 = view.byWeek(sundays[1].toString())
    const herbWeek2Entries = week2.byUser("herb").entries()
    const leslie2Entries = week2.byUser("leslie").entries()

    expect(herbWeek2Entries).toHaveLength(19)
    expect(leslie2Entries).toHaveLength(24)
  })
})
