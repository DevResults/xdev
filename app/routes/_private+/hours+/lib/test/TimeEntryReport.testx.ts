import { LocalDate } from "@js-joda/core"
import { describe, expect, test } from "vitest"
import { CLIENTS } from "../../../../../data/clients"
import { contacts } from "../../../../../data/contacts"
import { PROJECTS } from "../../../../../data/projects"
import { TimeEntryReport } from "../TimeEntryReport"
import { generateTimeEntries } from "../generateTimeEntries"

const data6wks = generateTimeEntries({
  clients: CLIENTS,
  userIds: contacts.map(d => d.userId),
  projects: PROJECTS,
  startDate: LocalDate.parse("2024-07-09"),
  weekCount: 6,
  seed: "TimeEntryReport.test",
})

describe.skip("TimeEntryReport", () => {
  test("builds a correct report", () => {
    const report = new TimeEntryReport(data6wks)

    expect(report.weeks).toHaveLength(6)
    expect(report.completeWeeks).toEqual(6)
    expect(report.userData).toHaveLength(10)

    const herbData = report.userData.find(d => d.userId === "herb")
    expect(herbData).toMatchInlineSnapshot(`
      {
        "averageMins": 2402,
        "completedWeeks": 6,
        "totalMins": 14412,
        "userId": "herb",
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
        "completedUserWeeks": 10,
        "isCompleted": true,
        "totalMins": 24024,
        "userMins": {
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
