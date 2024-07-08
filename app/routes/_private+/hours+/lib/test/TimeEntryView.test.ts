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
    expect(actual.entries().slice(0, 5)).toMatchInlineSnapshot(`
      [
        {
          "date": "2024-04-08",
          "description": "Out",
          "durationMins": 480,
          "id": "2024-04-08-herb-0",
          "projectId": "Out",
          "userId": "herb",
        },
        {
          "date": "2024-04-08",
          "description": "Fixed X-axis spacing in dashboard tiles",
          "durationMins": 96,
          "id": "2024-04-08-shane-0",
          "projectId": "Security",
          "userId": "shane",
        },
        {
          "date": "2024-04-08",
          "description": "Inculcated a cutting edge solution for Expertise France.",
          "durationMins": 96,
          "id": "2024-04-08-shane-1",
          "projectId": "Security",
          "userId": "shane",
        },
        {
          "date": "2024-04-08",
          "description": "Generated a wealth of custom data solutions for ChildFund.",
          "durationMins": 96,
          "id": "2024-04-08-shane-2",
          "projectId": "Tech wealth: Bug fixin",
          "userId": "shane",
        },
        {
          "clientId": "cepps",
          "date": "2024-04-08",
          "description": "Cold calls and working on connecting prospects from '22",
          "durationMins": 96,
          "id": "2024-04-08-shane-3",
          "projectId": "Support: Setup",
          "userId": "shane",
        },
      ]
    `)
  })

  test("byUser", () => {
    const view = new TimeEntryView(timeEntryData as TimeEntry[])
    const actual = view.byUser("herb")
    expect(actual.entries()).toHaveLength(136)
    expect(actual.entries().slice(0, 5)).toMatchInlineSnapshot(`
      [
        {
          "date": "2024-04-08",
          "description": "Out",
          "durationMins": 480,
          "id": "2024-04-08-herb-0",
          "projectId": "Out",
          "userId": "herb",
        },
        {
          "date": "2024-04-09",
          "description": "Singularitized 57 black hole event horizons",
          "durationMins": 240,
          "id": "2024-04-09-herb-0",
          "projectId": "Security",
          "userId": "herb",
        },
        {
          "date": "2024-04-09",
          "description": "Twisted and turned in a game of cat-and-mouse with the browser",
          "durationMins": 240,
          "id": "2024-04-09-herb-1",
          "projectId": "Support: Training",
          "userId": "herb",
        },
        {
          "clientId": "aba",
          "date": "2024-04-10",
          "description": "Explored the unknown territories of uncharted data sets",
          "durationMins": 96,
          "id": "2024-04-10-herb-0",
          "projectId": "Business: Proposals",
          "userId": "herb",
        },
        {
          "date": "2024-04-10",
          "description": "Met with CHISU Program and agreed to assist with data validation and cleaning for their maternal and child health indicators",
          "durationMins": 96,
          "id": "2024-04-10-herb-1",
          "projectId": "Out",
          "userId": "herb",
        },
      ]
    `)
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

    expect(actual.entries()).toMatchInlineSnapshot(`
      [
        {
          "date": "2023-05-17",
          "durationMins": 160,
          "id": "2023-05-17-leslie-0",
          "projectId": "Tech wealth: Bug fixin",
          "userId": "leslie",
        },
        {
          "date": "2023-05-17",
          "durationMins": 160,
          "id": "2023-05-17-leslie-1",
          "projectId": "Support: Setup",
          "userId": "leslie",
        },
      ]
    `)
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

    expect(actual).toEqual(["herb", "shane", "brent", "leslie", "ritika"])
  })

  test("fluent queries", () => {
    const view = new TimeEntryView(timeEntryData as TimeEntry[])
    const sundays = view.getSundays()

    const week1 = view.byWeek(sundays[0].toString())
    const herbWeek1 = week1.byUser("herb").entries()
    const leslieWeek1 = week1.byUser("leslie").entries()

    expect(herbWeek1).toHaveLength(18)
    expect(leslieWeek1).toHaveLength(21)

    const week2 = view.byWeek(sundays[1].toString())
    const herbWeek2 = week2.byUser("herb").entries()
    const leslieWeek2 = week2.byUser("leslie").entries()

    expect(herbWeek2).toHaveLength(19)
    expect(leslieWeek2).toHaveLength(24)
  })
})
