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
    durationMins: 13 * 60,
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
    entry.durationMins = 15
    expect(isValid(entry)).toBe(1)
  })
  test("with an invalid client return -1", () => {
    entry.projectId = ""
    entry.clientId = "client1"
    entry.durationMins = 13 * 60
    expect(isValid(entry)).toBe(-1)
  })

  test("with an valid client return 1", () => {
    entry.clientId = "aba"
    entry.projectId = ""
    entry.durationMins = 35
    expect(isValid(entry)).toBe(1)
  })

  test("with an invalid duration return -1", () => {
    entry.clientId = "aba"
    entry.projectId = "Overhead"
    entry.durationMins = 13 * 60
    expect(isValid(entry)).toBe(-1)
  })

  test("with an duration of 0 return 0", () => {
    entry.clientId = "aba"
    entry.projectId = "Overhead"
    entry.durationMins = 0
    expect(isValid(entry)).toBe(0)
  })

  test("with an valid duration return 1", () => {
    entry.clientId = "aba"
    entry.projectId = "Overhead"
    entry.durationMins = 60
    expect(isValid(entry)).toBe(1)
  })
})
