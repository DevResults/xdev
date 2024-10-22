import { describe, expect, test } from "vitest"
import { type Client } from "types/types"
import { csvToClients } from "../csvToClients"

describe("csvToClients", () => {
  test("parses properly formed csv data", () => {
    const csv = `
dev,DevResults
fomo,"Fear of Missing Out, Intl."
`
    const actual = csvToClients(csv)
    expect(actual).toHaveLength(2)
    const entry1 = actual[0] as Client
    expect(entry1.code).toEqual("dev")
    expect(entry1.description).toEqual("DevResults")
    const entry2 = actual[1] as Client
    expect(entry2.code).toEqual("fomo")
  })
})
