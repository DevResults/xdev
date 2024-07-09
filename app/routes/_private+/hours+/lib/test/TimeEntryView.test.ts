import { LocalDate } from "@js-joda/core"
import { getSunday } from "lib/getSunday"
import { type TimeEntry } from "types/types"
import { describe, expect, test } from "vitest"
import { CLIENTS } from "../../../../../data/clients"
import { CONTACTS } from "../../../../../data/contacts"
import { PROJECTS } from "../../../../../data/projects"
import { TimeEntryView } from "../TimeEntryView"
import { generateTimeEntries } from "../generateTimeEntries"

const data6wks = generateTimeEntries({
  clients: CLIENTS,
  userIds: CONTACTS.slice(0, 5).map(d => d.userId),
  projects: PROJECTS,
  startDate: LocalDate.parse("2024-07-09"),
  weekCount: 6,
  seed: "TimneEntryView.test",
})

describe("TimeEntryView", () => {
  test("byWeek", () => {
    const view = new TimeEntryView(data6wks)
    const sunday = getSunday(LocalDate.parse("2024-07-14"))
    const actual = view.byWeek(sunday)

    expect(actual.entries().length).toMatchInlineSnapshot(`101`)
    expect(actual.entries().slice(0, 2)).toMatchInlineSnapshot(`
      [
        {
          "clientId": undefined,
          "date": "2024-07-15",
          "description": "Lost the bid for Counterpart, but received positive feedback for future opportunities",
          "durationMins": 240,
          "id": "2024-07-15-herb-0",
          "projectId": "Tech wealth: Bug fixin",
          "userId": "herb",
        },
        {
          "clientId": undefined,
          "date": "2024-07-15",
          "description": "Adjudicated the dispute between databases and user interfaces for BAO.",
          "durationMins": 240,
          "id": "2024-07-15-herb-1",
          "projectId": "Support: Ongoing",
          "userId": "herb",
        },
      ]
    `)
  })

  test("byUser", () => {
    const view = new TimeEntryView(data6wks)
    const actual = view.byUser("herb")
    expect(actual.entries().length).toMatchInlineSnapshot(`122`)
    expect(actual.entries().slice(0, 2)).toMatchInlineSnapshot(`
      [
        {
          "clientId": undefined,
          "date": "2024-07-08",
          "description": "Reviewed tenable scan",
          "durationMins": 69,
          "id": "2024-07-08-herb-0",
          "projectId": "Support: Training",
          "userId": "herb",
        },
        {
          "clientId": undefined,
          "date": "2024-07-08",
          "description": "Streamlined the data entry process for The Carter Center by integrating an API from the Ministry of Health",
          "durationMins": 69,
          "id": "2024-07-08-herb-1",
          "projectId": "Tech wealth: Bug fixin",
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
        date: LocalDate.parse("2023-05-17"),
        projectId: "Tech wealth: Bug fixin",
        durationMins: 160,
      },
      {
        id: "2023-05-17-leslie-1",
        userId: "leslie",
        date: LocalDate.parse("2023-05-17"),
        projectId: "Support: Setup",
        durationMins: 160,
      },
      {
        id: "2024-05-17-leslie-2",
        userId: "leslie",
        date: LocalDate.parse("2024-05-17"),
        projectId: "Support: Ongoing",
        durationMins: 160,
      },
      {
        id: "2024-05-17-leslie-3",
        userId: "leslie",
        date: LocalDate.parse("2024-05-17"),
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
    const view = new TimeEntryView(data6wks)
    const actual = view.getSundays()

    expect(actual).toHaveLength(6)
    expect(actual[0].toString()).toMatchInlineSnapshot(`"2024-07-07"`)
    expect(actual[5].toString()).toMatchInlineSnapshot(`"2024-08-11"`)
  })

  test("getUsers", () => {
    const view = new TimeEntryView(data6wks)
    const actual = view.getUsers()

    expect(actual).toEqual(["herb", "shane", "brent", "leslie", "ritika"])
  })

  test("fluent queries", () => {
    const view = new TimeEntryView(data6wks)
    const sundays = view.getSundays()

    const week1 = view.byWeek(sundays[0])
    const herbWeek1 = week1.byUser("herb").entries()
    const leslieWeek1 = week1.byUser("leslie").entries()

    expect(herbWeek1.length).toMatchInlineSnapshot(`22`)
    expect(leslieWeek1.length).toMatchInlineSnapshot(`18`)

    const week2 = view.byWeek(sundays[1])
    const herbWeek2 = week2.byUser("herb").entries()
    const leslieWeek2 = week2.byUser("leslie").entries()

    expect(herbWeek2.length).toMatchInlineSnapshot(`23`)
    expect(leslieWeek2.length).toMatchInlineSnapshot(`14`)
  })
})
