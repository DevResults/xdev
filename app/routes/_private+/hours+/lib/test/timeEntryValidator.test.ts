import { LocalDate } from "@js-joda/core"
import { CLIENTS } from "data/clients"
import { PROJECTS } from "data/projects"
import { type TimeEntry, type Timestamp } from "types/types"
import { describe, expect, test } from "vitest"
import { isValid } from "./timeEntryValidator"

const context = { clients: CLIENTS, projects: PROJECTS }

describe("timeEntryValidator", () => {
  const id = "clx8sdcwo0000y1rlkxhvvhd2"
  const date = LocalDate.now().toString()
  const timestamp: Timestamp = Date.now() as Timestamp
  const userId = "clx8shnys0000y1rlg1tovt9v"

  test("with an invalid project return -1", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "1234",
      clientId: undefined,
      timestamp,
    }
    expect(isValid(entry, context)).toBe(-1)
  })

  test("with a valid project return 1", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "0003",
      clientId: undefined,
      timestamp,
    }
    expect(isValid(entry, context)).toBe(1)
  })

  test("with a valid project that requires client but no clientId return -1", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "0006",
      clientId: undefined,
      timestamp,
    }
    expect(isValid(entry, context)).toBe(-1)
  })

  test("with a valid project that requires client but invalid clientId return -1", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "0006",
      clientId: "1234",
      timestamp,
    }

    entry.durationMins = 15
    expect(isValid(entry, context)).toBe(-1)
  })

  test("with a valid project that requires client and with valid clientId return 1", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "0006",
      clientId: "0001",
      timestamp,
    }

    expect(isValid(entry, context)).toBe(1)
  })

  test("with an invalid client return -1", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "0006",
      clientId: "1234",
      timestamp,
    }

    expect(isValid(entry, context)).toBe(-1)
  })

  test("with a valid client return 1", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "0006",
      clientId: "0001",
      timestamp,
    }

    expect(isValid(entry, context)).toBe(1)
  })

  test("with a negative duration return -1", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: -1,
      projectId: "0003",
      clientId: "0001",
      timestamp,
    }
    expect(isValid(entry, context)).toBe(-1)
  })

  test("with a duration over 12 hours return -1", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 13 * 60,
      projectId: "0003",
      clientId: "0001",
      timestamp,
    }
    expect(isValid(entry, context)).toBe(-1)
  })

  test("with a duration of 0 return 0", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 0,
      projectId: "0003",
      clientId: "0001",
      timestamp,
    }
    expect(isValid(entry, context)).toBe(0)
  })
})
