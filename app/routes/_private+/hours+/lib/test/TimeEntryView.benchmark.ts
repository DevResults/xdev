import { bench, describe, expect } from "vitest"
import { type TimeEntry } from "types/types"
import { TimeEntryView } from "../TimeEntryView"

const doWork = (data: TimeEntry[], expectedCounts: number[]) => {
  const view = new TimeEntryView(data)
  const sundays = view.getSundays()

  const week1 = view.byWeek(sundays[0].toString())
  const herbWeek1Entries = week1.byUser("herb").entries()
  const leslie1Entries = week1.byUser("leslie").entries()

  expect(herbWeek1Entries).toHaveLength(expectedCounts[0])
  expect(leslie1Entries).toHaveLength(expectedCounts[1])

  const week2 = view.byWeek(sundays[1].toString())
  const herbWeek2Entries = week2.byUser("herb").entries()
  const leslie2Entries = week2.byUser("leslie").entries()

  expect(herbWeek2Entries).toHaveLength(expectedCounts[2])
  expect(leslie2Entries).toHaveLength(expectedCounts[3])
}

describe("TimeEntryView benchmarks", () => {
  bench("fluent queries against 1yr generated data", async () => {
    /* eslint-disable-next-line */
    const timeEntryData1yr = await import("../../../../../data/generated/time-entries-1yr.json")
    doWork(timeEntryData1yr.default as TimeEntry[], [20, 13, 26, 22])
  })

  bench("fluent queries against 5yr generated data", async () => {
    /* eslint-disable-next-line */
    const timeEntryData5yr = await import("../../../../../data/generated/time-entries-5yr.json")
    doWork(timeEntryData5yr.default as TimeEntry[], [21, 17, 20, 18])
  })

  bench("fluent queries against 10yr generated data", async () => {
    /* eslint-disable-next-line */
    const timeEntryData10yr = await import("../../../../../data/generated/time-entries-10yr.json")
    doWork(timeEntryData10yr.default as TimeEntry[], [12, 19, 30, 30])
  })

  // bench("fluent queries against 20yr generated data", async () => {
  //   /* eslint-disable-next-line */
  //   const timeEntryData20yr = await import("../../../../../data/generated/time-entries-20yr.json")
  //   doWork(timeEntryData20yr.default as TimeEntry[], [21, 28, 19, 26])
  // })
})
