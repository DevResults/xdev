import hoursCsv from "data/csv/actual-hours.csv?raw"
import { bench, describe, expect } from "vitest"
import { testCsvToTimeEntries } from "../csvToTimeEntries.test"

describe("csvToTimeEntries", () => {
  bench("parses properly formed csv data", () => {
    const csv = hoursCsv.split("\n").slice(0, 1000).join("\n")
    const [_errors, values] = testCsvToTimeEntries(csv)
    expect(values).toHaveLength(1000)
  })
})
