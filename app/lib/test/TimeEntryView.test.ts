import { LocalDate } from "@js-joda/core"
import { clients } from "data/clients"
import { contacts } from "data/contacts"
import { projects } from "data/projects"
import { $, E, pipe } from "lib/Effect"
import { getSunday } from "lib/getSunday"
import { ClientCollection, ProvidedClients } from "schema/ClientCollection"
import { ProjectCollection, ProvidedProjects } from "schema/ProjectCollection"
import { type TimeEntryInput } from "schema/TimeEntry"
import { parseTimeEntry } from "schema/lib/parseTimeEntry"
import { describe, expect, test } from "vitest"
import { TimeEntryView } from "../TimeEntryView"
import { generateTimeEntries } from "../generateTimeEntries"
import { stripFields } from "./stripFields"

const strip = stripFields(["id", "timestamp"])
const TestProjects = new ProjectCollection(projects)
const TestClients = new ClientCollection(clients)

const data6wks = generateTimeEntries({
  clients,
  contacts: contacts.slice(0, 5),
  projects,
  startDate: LocalDate.parse("2024-07-09"),
  weekCount: 6,
  seed: "TimeEntryView.test",
})

describe("TimeEntryView", () => {
  test("byWeek", () => {
    const view = new TimeEntryView(data6wks)
    const sunday = getSunday(LocalDate.parse("2024-07-14"))
    const actual = view.byWeek(sunday)

    expect(actual.entries.length).toMatchInlineSnapshot(`47`)

    expect(actual.entries.slice(0, 2).map(d => strip(d))).toMatchInlineSnapshot(`
      [
        {
          "contactId": "herb",
          "date": {
            "_day": 15,
            "_month": 7,
            "_year": 2024,
          },
          "description": "",
          "duration": 420,
          "input": "7:00 #Feature:Metadata-visualization",
          "project": {
            "code": "Feature",
            "color": "#f59e0b",
            "description": undefined,
            "requiresClient": false,
            "subCode": "Metadata-visualization",
          },
        },
        {
          "contactId": "herb",
          "date": {
            "_day": 15,
            "_month": 7,
            "_year": 2024,
          },
          "description": "",
          "duration": 75,
          "input": "1:15 #Feature:Survey123",
          "project": {
            "code": "Feature",
            "color": "#f59e0b",
            "description": undefined,
            "requiresClient": false,
            "subCode": "Survey123",
          },
        },
      ]
    `)
  })

  test("byContact", () => {
    const view = new TimeEntryView(data6wks)
    const actual = view.byContact("herb")
    expect(actual.entries.length).toMatchInlineSnapshot(`35`)

    expect(actual.entries.slice(0, 2).map(d => strip(d))).toMatchInlineSnapshot(`
      [
        {
          "contactId": "herb",
          "date": {
            "_day": 8,
            "_month": 7,
            "_year": 2024,
          },
          "description": "",
          "duration": 150,
          "input": "2:30 #Support:Scaling-training-&-help",
          "project": {
            "code": "Support",
            "color": "#10b981",
            "description": "Videos, help materials, etc.",
            "requiresClient": false,
            "subCode": "Scaling-training-&-help",
          },
        },
        {
          "contactId": "herb",
          "date": {
            "_day": 8,
            "_month": 7,
            "_year": 2024,
          },
          "description": "",
          "duration": 180,
          "input": "3:00 #Overhead",
          "project": {
            "code": "Overhead",
            "color": "#84cc16",
            "description": "General meetings, company process stuff, finance stuff, HR, onboarding, learning…",
            "requiresClient": false,
            "subCode": undefined,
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
        E.provideService(ProvidedProjects, TestProjects),
        E.provideService(ProvidedClients, TestClients),
        $,
      ),
    )
    const view = new TimeEntryView(sampleData)
    const actual = view.byYear(2023)

    expect(actual.entries.map(d => strip(d))).toMatchInlineSnapshot(`
      [
        {
          "client": undefined,
          "contactId": "leslie",
          "date": {
            "_day": 17,
            "_month": 5,
            "_year": 2023,
          },
          "description": "",
          "duration": 160,
          "input": "160min #Security",
          "project": {
            "code": "Security",
            "color": "#22c55e",
            "description": "All things security",
            "requiresClient": false,
            "subCode": undefined,
          },
        },
        {
          "client": {
            "code": "aba",
          },
          "contactId": "leslie",
          "date": {
            "_day": 17,
            "_month": 5,
            "_year": 2023,
          },
          "description": "",
          "duration": 160,
          "input": "160min #Support: Setup @aba",
          "project": {
            "code": "Support",
            "color": "#10b981",
            "description": "Everything before the instance goes live",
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

    expect(herbWeek1.length).toMatchInlineSnapshot(`13`)
    expect(leslieWeek1.length).toMatchInlineSnapshot(`11`)

    const week2 = view.byWeek(sundays[1])
    const herbWeek2 = week2.byContact("herb").entries
    const leslieWeek2 = week2.byContact("leslie").entries

    expect(herbWeek2.length).toMatchInlineSnapshot(`9`)
    expect(leslieWeek2.length).toMatchInlineSnapshot(`11`)
  })
})
