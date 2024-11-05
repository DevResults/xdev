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

describe.skip("TimeEntryReport", () => {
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
        "totalMins": 14412,
        "contactId": "herb",
        "weeks": {
          "2024-07-07": 2403,
          "2024-07-14": 2400,
          "2024-07-21": 2400,
          "2024-07-28": 2403,
          "2024-08-04": 2403,
          "2024-08-11": 2403,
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
        "isCompleted": true,
        "totalMins": 24024,
        "contactMins": {
          "aasit": 2400,
          "brent": 2406,
          "colleen": 2403,
          "fred": 2400,
          "herb": 2400,
          "leslie": 2403,
          "nathan": 2400,
          "reid": 2403,
          "ritika": 2403,
          "shane": 2406,
        },
      }
    `)
  })
})
