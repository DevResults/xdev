import { LocalDate } from "@js-joda/core"
import { clients } from "data/clients"
import { contacts } from "data/contacts"
import { projects } from "data/projects"
import { Effect as E, pipe } from "effect"
import { getSunday } from "lib/getSunday"
import { Clients, ClientsProvider } from "schema/Client"
import { Projects, ProjectsProvider } from "schema/Project"
import { type TimeEntry, type TimeEntryInput } from "schema/TimeEntry"
import { parseTimeEntry } from "schema/parse/parseTimeEntry"
import { describe, expect, test } from "vitest"
import { TimeEntryView } from "../TimeEntryView"
import { generateTimeEntries } from "../generateTimeEntries"

const TestProjects = new ProjectsProvider(projects)
const TestClients = new ClientsProvider(clients)

const data6wks = generateTimeEntries({
  clients,
  contactIds: contacts.slice(0, 5).map(d => d.id),
  projects,
  startDate: LocalDate.parse("2024-07-09"),
  weekCount: 6,
  seed: "TimeEntryView.test",
})

const stripPropertiesThatChange = (d: TimeEntry) => {
  const { id, timestamp, ...rest } = d // eslint-disable-line unused-imports/no-unused-vars
  return rest
}

describe("TimeEntryView", () => {
  test("byWeek", () => {
    const view = new TimeEntryView(data6wks)
    const sunday = getSunday(LocalDate.parse("2024-07-14"))
    const actual = view.byWeek(sunday)

    expect(actual.entries.length).toMatchInlineSnapshot(`104`)

    expect(actual.entries.slice(0, 2).map(d => stripPropertiesThatChange(d)))
      .toMatchInlineSnapshot(`
      [
        {
          "contactId": "herb",
          "date": "2024-07-15",
          "description": "Developed a new data collection tool for Inlap to optimize their data collection",
          "duration": 69,
          "input": "",
          "project": Project {
            "code": "Feature",
            "description": undefined,
            "id": "019",
            "requiresClient": false,
            "subCode": "EditGrid",
          },
        },
        {
          "contactId": "herb",
          "date": "2024-07-15",
          "description": "Updated data visualization in reports",
          "duration": 69,
          "input": "",
          "project": Project {
            "code": "Feature",
            "description": undefined,
            "id": "019",
            "requiresClient": false,
            "subCode": "EditGrid",
          },
        },
      ]
    `)
  })

  test("byContact", () => {
    const view = new TimeEntryView(data6wks)
    const actual = view.byContact("herb")
    expect(actual.entries.length).toMatchInlineSnapshot(`116`)

    expect(actual.entries.slice(0, 2).map(d => stripPropertiesThatChange(d)))
      .toMatchInlineSnapshot(`
        [
          {
            "contactId": "herb",
            "date": "2024-07-08",
            "description": "Out",
            "duration": 480,
            "input": "Out 480mins",
            "project": Project {
              "code": "Out",
              "description": undefined,
              "id": "046",
              "requiresClient": false,
              "subCode": undefined,
            },
          },
          {
            "contactId": "herb",
            "date": "2024-07-09",
            "description": "Elevated the standard of data management for Counterpart.",
            "duration": 160,
            "input": "",
            "project": Project {
              "code": "Feature",
              "description": undefined,
              "id": "036",
              "requiresClient": false,
              "subCode": "Pseudonyms",
            },
          },
        ]
      `)
  })

  test("byYear", () => {
    const sampleData = [
      {
        contactId: "leslie",
        date: LocalDate.parse("2023-05-17"),
        input: "160min #Security",
      },
      {
        contactId: "leslie",
        date: LocalDate.parse("2023-05-17"),
        input: "160min #Support: Setup @aba",
      },
      {
        contactId: "leslie",
        date: LocalDate.parse("2024-05-17"),
        input: "160min #Support: Ongoing",
      },
      {
        contactId: "leslie",
        date: LocalDate.parse("2024-05-17"),
        input: "160min #Support: Ongoing",
      },
    ].map(d =>
      pipe(
        d as TimeEntryInput,
        parseTimeEntry,
        E.provideService(Projects, TestProjects),
        E.provideService(Clients, TestClients),
        E.runSync,
      ),
    )
    const view = new TimeEntryView(sampleData)
    const actual = view.byYear(2023)

    expect(actual.entries.map(d => stripPropertiesThatChange(d))).toMatchInlineSnapshot(`
      [
        {
          "client": undefined,
          "contactId": "leslie",
          "date": "2023-05-17",
          "description": "",
          "duration": 160,
          "input": "160min #Security",
          "project": Project {
            "code": "Security",
            "description": "All things security",
            "id": "048",
            "requiresClient": false,
            "subCode": undefined,
          },
        },
        {
          "client": Client {
            "code": "aba",
            "id": "001",
          },
          "contactId": "leslie",
          "date": "2023-05-17",
          "description": "",
          "duration": 160,
          "input": "160min #Support: Setup @aba",
          "project": Project {
            "code": "Support",
            "description": "Everything before the instance goes live",
            "id": "053",
            "requiresClient": true,
            "subCode": "Setup",
          },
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

  test("getContacts", () => {
    const view = new TimeEntryView(data6wks)
    const actual = view.getContacts()

    expect(actual).toEqual(["herb", "shane", "brent", "leslie", "ritika"])
  })

  test("fluent queries", () => {
    const view = new TimeEntryView(data6wks)
    const sundays = view.getSundays()

    const week1 = view.byWeek(sundays[0])
    const herbWeek1 = week1.byContact("herb").entries
    const leslieWeek1 = week1.byContact("leslie").entries

    expect(herbWeek1.length).toMatchInlineSnapshot(`18`)
    expect(leslieWeek1.length).toMatchInlineSnapshot(`21`)

    const week2 = view.byWeek(sundays[1])
    const herbWeek2 = week2.byContact("herb").entries
    const leslieWeek2 = week2.byContact("leslie").entries

    expect(herbWeek2.length).toMatchInlineSnapshot(`29`)
    expect(leslieWeek2.length).toMatchInlineSnapshot(`16`)
  })
})
