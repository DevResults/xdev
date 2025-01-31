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

    expect(report.weeks).toHaveLength(6)
    expect(report.completeWeeks).toEqual(6)
    expect(report.contactData).toHaveLength(10)

    const herbData = report.contactData.find(d => d.contactId === "herb")
    expect(herbData).toMatchInlineSnapshot(`
      {
        "averageMins": 2378,
        "completedWeeks": 6,
        "contactId": "herb",
        "totalMins": 14265,
        "weeks": {
          "2024-07-07": 2490,
          "2024-07-14": 2370,
          "2024-07-21": 2205,
          "2024-07-28": 2370,
          "2024-08-04": 2460,
          "2024-08-11": 2370,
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
          "aasit": 2370,
          "brent": 2415,
          "colleen": 2310,
          "fred": 2355,
          "herb": 2370,
          "leslie": 2370,
          "nathan": 2280,
          "reid": 2355,
          "ritika": 2385,
          "shane": 2325,
        },
        "isCompleted": true,
        "totalMins": 23535,
      }
    `)
  })
})
