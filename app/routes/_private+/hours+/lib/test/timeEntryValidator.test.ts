import { LocalDate } from "@js-joda/core"
import { CLIENTS } from "data/clients"
import { PROJECTS } from "data/projects"
import { type TimeEntry, type Timestamp } from "types/types"
import { TimeEntryValidatorErrors, type InvalidResult } from "types/ValidationResult"
import { describe, expect, test } from "vitest"
import { isValid } from "../timeEntryValidator"

const context = { clients: CLIENTS, projects: PROJECTS }

describe("timeEntryValidator", () => {
  const id = "clx8sdcwo0000y1rlkxhvvhd2"
  const date = LocalDate.now().toString()
  const timestamp: Timestamp = Date.now() as Timestamp
  const userId = "clx8shnys0000y1rlg1tovt9v"

  test("with an invalid project return isValid false", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "1234",
      clientId: undefined,
      timestamp,
    }
    const validationResult = isValid(entry, context)
    expect(validationResult.isValid).toBe(false)
    expect((validationResult as InvalidResult).error.message).toBe(
      TimeEntryValidatorErrors.PROJECT_NOT_FOUND,
    )
  })

  test("with a valid project return isValid  true", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "0003",
      clientId: undefined,
      timestamp,
    }
    const validationResult = isValid(entry, context)
    expect(validationResult.isValid).toBe(true)
  })

  test("with a valid project that requires client but no clientId return isValid false", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "0006",
      clientId: undefined,
      timestamp,
    }
    const validationResult = isValid(entry, context)
    expect(validationResult.isValid).toBe(false)
    expect((validationResult as InvalidResult).error.message).toBe(
      TimeEntryValidatorErrors.PROJECT_REQUIRES_CLIENT_BUT_NO_CLIENT_PROVIDED,
    )
  })

  test("with a valid project that requires client but invalid clientId return isValid false", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "0006",
      clientId: "1234",
      timestamp,
    }
    const validationResult = isValid(entry, context)
    expect(validationResult.isValid).toBe(false)
    expect((validationResult as InvalidResult).error.message).toBe(
      TimeEntryValidatorErrors.CLIENT_NOT_FOUND,
    )
  })

  test("with a valid project that requires client and with valid clientId return isValid true", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "0006",
      clientId: "0001",
      timestamp,
    }
    const validationResult = isValid(entry, context)
    expect(validationResult.isValid).toBe(true)
  })

  test("with an invalid client return isValid false", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "0006",
      clientId: "1234",
      timestamp,
    }

    const validationResult = isValid(entry, context)
    expect(validationResult.isValid).toBe(false)
    expect((validationResult as InvalidResult).error.message).toBe(
      TimeEntryValidatorErrors.CLIENT_NOT_FOUND,
    )
  })

  test("with a valid client return isValid true", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 15,
      projectId: "0006",
      clientId: "0001",
      timestamp,
    }

    const validationResult = isValid(entry, context)
    expect(validationResult.isValid).toBe(true)
  })

  test("with a negative duration return isValid false", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: -1,
      projectId: "0003",
      clientId: "0001",
      timestamp,
    }
    const validationResult = isValid(entry, context)
    expect(validationResult.isValid).toBe(false)
    expect((validationResult as InvalidResult).error.message).toBe(
      TimeEntryValidatorErrors.DURATION_IS_NEGATIVE,
    )
  })

  test("with a duration over 12 hours return isValid false", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 13 * 60,
      projectId: "0003",
      clientId: "0001",
      timestamp,
    }
    const validationResult = isValid(entry, context)
    expect(validationResult.isValid).toBe(false)
    expect((validationResult as InvalidResult).error.message).toBe(
      TimeEntryValidatorErrors.DURATION_OVER_12_H,
    )
  })

  test("with a duration of 0 return isValid false", () => {
    const entry: TimeEntry = {
      id,
      userId,
      date,
      durationMins: 0,
      projectId: "0003",
      clientId: "0001",
      timestamp,
    }
    const validationResult = isValid(entry, context)
    expect(validationResult.isValid).toBe(false)
    expect((validationResult as InvalidResult).error.message).toBe(
      TimeEntryValidatorErrors.DURATION_IS_ZERO,
    )
  })
})
