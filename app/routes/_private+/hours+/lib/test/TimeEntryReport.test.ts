import { type TimeEntry } from "types/types"
import { describe, expect, test } from "vitest"
import _timeEntryData from "../../../../../data/generated/time-entries-6w.json"
import { TimeEntryReport } from "../TimeEntryReport"

const timeEntryData = _timeEntryData as TimeEntry[]

describe("TimeEntryReport", () => {
  test("builds a correct report", () => {
    const report = new TimeEntryReport(timeEntryData)

    expect(report.weeks).toHaveLength(6)
    expect(report.completeWeeks).toEqual(6)
    expect(report.userData).toHaveLength(5)

    const herbData = report.userData.find(d => d.userId === "herb")
    expect(herbData).toMatchInlineSnapshot(`
      {
        "averageMins": 2400,
        "completedWeeks": 6,
        "totalMins": 14400,
        "userId": "herb",
        "weeks": {
          "2024-04-07": 2400,
          "2024-04-14": 2400,
          "2024-04-21": 2399.9999999999995,
          "2024-04-28": 2400,
          "2024-05-05": 2400,
          "2024-05-12": 2400,
        },
      }
    `)
  })

  test("getWeek returns correct data", () => {
    const report = new TimeEntryReport(timeEntryData)
    const actual = report.getWeek("2024-04-07")

    expect(actual).toMatchInlineSnapshot(`
      {
        "completedUserWeeks": 5,
        "isCompleted": true,
        "totalMins": 12000,
        "userMins": {
          "brent": 2399.9999999999995,
          "herb": 2400,
          "leslie": 2400,
          "ritika": 2400.000000000001,
          "shane": 2400,
        },
      }
    `)
  })
})
