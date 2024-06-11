import { describe, expect, test } from "vitest"
import { LocalDate } from "@js-joda/core"
import { getSunday } from "lib/getSunday"
import { type TimeEntry } from "types/types"
import timeEntryData from "../../../../../data/generated/time-entries-6w.json"
import { TimeEntryView } from "../TimeEntryView"

describe("TimeEntryView", () => {
  test("byWeek", () => {
    const view = new TimeEntryView(timeEntryData as TimeEntry[])
    const sunday = getSunday(LocalDate.parse("2024-04-08"))
    const actual = view.byWeek(sunday.toString())

    expect(actual.entries()).toHaveLength(127)
  })
})
