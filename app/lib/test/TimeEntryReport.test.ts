import { LocalDate } from "@js-joda/core"
import { clients } from "data/clients"
import { contacts } from "data/contacts"
import { projects } from "data/projects"
import { describe, expect, test } from "vitest"
import { TimeEntryReport } from "../TimeEntryReport"
import { generateTimeEntries } from "../generateTimeEntries"

const data6wks = generateTimeEntries({
  clients,
  contacts,
  projects,
  startDate: LocalDate.parse("2024-07-09"),
  weekCount: 6,
  seed: "TimeEntryReport.test",
})

describe("TimeEntryReport", () => {
  test("builds a correct report", () => {
    const report = new TimeEntryReport(data6wks)

    expect(report.weeks.length).toMatchInlineSnapshot(`6`)
    expect(report.completeWeeks).toMatchInlineSnapshot(`4`)
    expect(report.contactData).toHaveLength(10)

    const herbData = report.contactData.find(d => d.contactId === "herb")
    expect(herbData).toMatchInlineSnapshot(`
      {
        "averageMins": 2368,
        "completedWeeks": 6,
        "contactId": "herb",
        "totalMins": 14205,
        "weeks": {
          "2024-07-07": 2190,
          "2024-07-14": 2280,
          "2024-07-21": 2400,
          "2024-07-28": 2505,
          "2024-08-04": 2475,
          "2024-08-11": 2355,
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
          "aasit": 2475,
          "brent": 2415,
          "colleen": 2400,
          "fred": 2385,
          "herb": 2280,
          "leslie": 2325,
          "nathan": 2460,
          "reid": 2370,
          "ritika": 2310,
          "shane": 2415,
        },
        "isCompleted": true,
        "totalMins": 23835,
      }
    `)
  })
})
