import { describe, expect, test } from "vitest"
import { csvToClients } from "../csvToClients"

describe("csvToClients", () => {
  test("parses properly formed csv data", () => {
    const csv = `
dev,DevResults
fomo,"Fear of Missing Out, Intl."
`
    const actual = csvToClients(csv)
    expect(actual).toHaveLength(2)

    const [entry1, entry2] = actual

    expect(entry1.code).toEqual("dev")
    expect(entry1.description).toEqual("DevResults")

    expect(entry2.code).toEqual("fomo")
  })
})
