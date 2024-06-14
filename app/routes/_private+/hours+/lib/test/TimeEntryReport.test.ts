import { describe, expect, test } from "vitest"
import { type TimeEntry } from "types/types"
import timeEntryData from "../../../../../data/generated/time-entries-6w.json"
import { TimeEntryReport } from "../TimeEntryReport"

describe("TimeEntryReport", () => {
  test("builds a correct report", () => {
    const report = new TimeEntryReport(timeEntryData as TimeEntry[])

    expect(report.weeks).toHaveLength(6)
    expect(report.completeWeeks).toEqual(6)
    expect(report.userData).toHaveLength(5)
    const herbData = report.userData.find(d => d.userId === "herb")
    expect(herbData?.completedWeeks).toEqual(6)
    expect(herbData?.averageMins).toEqual(2400)
    expect(herbData?.totalMins).toEqual(14_400)
  })

  test("getWeek returns correct data", () => {
    const report = new TimeEntryReport(timeEntryData as TimeEntry[])
    const actual = report.getWeek("2024-04-07")

    expect(actual.completedUserWeeks).toEqual(5)
    expect(actual.isCompleted).toEqual(true)
    expect(actual.totalMins).toEqual(12_000)
    expect(actual.userMins.herb).toEqual(2400)
    expect(actual.userMins.leslie).toEqual(2400)
  })
})
