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

  test("with an invalid project return -1", () => {
    entry.projectId = "project1"
    entry.clientId = undefined
    expect(isValid(entry)).toBe(-1)
  })

  test("with an valid project return 1", () => {
    entry.projectId = "Overhead"
    entry.clientId = undefined
    expect(isValid(entry)).toBe(1)
  })
  test("with an invalid client return -1", () => {
    entry.clientId = "client1"
    entry.projectId = ""
    expect(isValid(entry)).toBe(-1)
  })

  test("with an valid client return 1", () => {
    entry.clientId = "aba"
    entry.projectId = ""
    expect(isValid(entry)).toBe(1)
  })
})
