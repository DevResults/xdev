import { describe, expect, test } from "vitest"
import { type TimeEntry, type Timestamp } from "types/types"
import { isValid } from "./timeEntryValidator"

describe("timeEntryValidator", () => {
  const timestamp: Timestamp = Date.now() as Timestamp
  const entry: TimeEntry = {
    clientId: "",
    id: "",
    userId: "",
    date: "",
    durationMins: 0,
    projectId: "",
    timestamp,
  }
  test("with an invalid client return -1", () => {
    entry.clientId = "client1"
    expect(isValid(entry)).toBe(-1)
  })

  test("with an valid client return 1", () => {
    entry.clientId = "aba"
    expect(isValid(entry)).toBe(1)
  })
})
