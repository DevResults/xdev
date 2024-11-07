import { LocalDate } from "@js-joda/core"
import { clients } from "data/clients"
import { contacts } from "data/contacts"
import { projects } from "data/projects"
import { describe, expect, test } from "vitest"
import { TimeEntryReport } from "../TimeEntryReport"
import { generateTimeEntries } from "../generateTimeEntries"

const data6wks = generateTimeEntries({
  clients,
  contactIds: contacts.map(d => d.id),
  projects,
  startDate: LocalDate.parse("2024-07-09"),
  weekCount: 6,
  seed: "TimeEntryReport.test",
})

describe("TimeEntryReport", () => {
  test("builds a correct report", () => {
    const report = new TimeEntryReport(data6wks)

    expect(report.weeks).toHaveLength(6)
    expect(report.completeWeeks).toEqual(6)
    expect(report.contactData).toHaveLength(10)

    const herbData = report.contactData.find(d => d.contactId === "herb")
    expect(herbData).toMatchInlineSnapshot(`
      {
        "averageMins": 2402,
        "completedWeeks": 6,
        "contactId": "herb",
        "totalMins": 14412,
        "weeks": {
          "2024-07-07": 2406,
          "2024-07-14": 2400,
          "2024-07-21": 2403,
          "2024-07-28": 2403,
          "2024-08-04": 2400,
          "2024-08-11": 2400,
        },
      }
    `)
  })

  test("getWeek returns correct data", () => {
    const report = new TimeEntryReport(data6wks)
    const actual = report.getWeek("2024-07-14")

    expect(actual).toMatchInlineSnapshot(`
      {
        "completedContactWeeks": 10,
        "contactMins": {
          "aasit": 2400,
          "brent": 2400,
          "colleen": 2403,
          "fred": 2400,
          "herb": 2400,
          "leslie": 2403,
          "nathan": 2406,
          "reid": 2400,
          "ritika": 2406,
          "shane": 2400,
        },
        "isCompleted": true,
        "totalMins": 24018,
      }
    `)
  })
})
