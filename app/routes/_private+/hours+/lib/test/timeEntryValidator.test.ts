import { type TimeEntry, type Timestamp } from "types/types"
import { describe, expect, test } from "vitest"
import { CLIENTS } from "data/clients"
import { PROJECTS } from "data/projects"
import { isValid } from "../timeEntryValidator"

const context = { clients: CLIENTS, projects: PROJECTS }

describe("timeEntryValidator", () => {
  const timestamp: Timestamp = Date.now() as Timestamp
  const entry: TimeEntry = {
    clientId: "",
    id: "",
    userId: "",
    date: "",
    durationMins: -1,
    projectId: "",
    timestamp,
  }

  test("with an invalid project return -1", () => {
    entry.projectId = "project1"
    entry.clientId = undefined
    expect(isValid(entry, context)).toBe(-1)
  })

  test("with a valid project return 1", () => {
    entry.projectId = "Overhead"
    entry.clientId = undefined
    entry.durationMins = 15
    expect(isValid(entry, context)).toBe(1)
  })

  test("with a valid project that requires client but no clientId return -1", () => {
    entry.projectId = "Support: Setup"
    entry.clientId = undefined
    entry.durationMins = 15
    expect(isValid(entry, context)).toBe(-1)
  })

  test("with a valid project that requires client but invalid clientId return -1", () => {
    entry.projectId = "Support: Setup"
    entry.clientId = "client1"
    entry.durationMins = 15
    expect(isValid(entry, context)).toBe(-1)
  })

  test("with a valid project that requires client and with valid clientId return 1", () => {
    entry.projectId = "Support: Setup"
    entry.clientId = "aba"
    entry.durationMins = 15
    expect(isValid(entry, context)).toBe(1)
  })

  test("with an invalid client return -1", () => {
    entry.projectId = ""
    entry.clientId = "client1"
    entry.durationMins = 13 * 60
    expect(isValid(entry, context)).toBe(-1)
  })

  test("with a valid client return 1", () => {
    entry.clientId = "aba"
    entry.projectId = ""
    entry.durationMins = 35
    expect(isValid(entry, context)).toBe(1)
  })

  test("with an invalid duration return -1", () => {
    entry.clientId = "aba"
    entry.projectId = "Overhead"
    entry.durationMins = -1
    expect(isValid(entry, context)).toBe(-1)
  })

  test("with an invalid duration return -1", () => {
    entry.clientId = "aba"
    entry.projectId = "Overhead"
    entry.durationMins = 13 * 60
    expect(isValid(entry, context)).toBe(-1)
  })

  test("with a duration of 0 return 0", () => {
    entry.clientId = "aba"
    entry.projectId = "Overhead"
    entry.durationMins = 0
    expect(isValid(entry, context)).toBe(0)
  })

  test("with a valid duration return 1", () => {
    entry.clientId = "aba"
    entry.projectId = "Overhead"
    entry.durationMins = 60
    expect(isValid(entry, context)).toBe(1)
  })
})
