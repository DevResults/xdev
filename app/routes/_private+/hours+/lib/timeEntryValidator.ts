import { type Client, type Project, type TimeEntry } from "types/types"
import { VALID, ValidationError, type ValidationResult } from "types/ValidationResult"

const MAX_DURATION = 12 * 60

/**
 * Checks if a given entry of type {@link TimeEntry} is valid.
 *
 * Enforces the following rules:
 * - An entry with an unknown client is not valid
 * - An entry with a negative duration is not valid
 * - An entry with a duration of over 12 hours is not valid
 * - An entry with an empty or zero duration is not valid
 * - An entry tagged with a project that has requireClient:true and no client tag is not valid
 **/
export function isValid(
  /** A TimeEntry entity to be validated */
  entry: TimeEntry,
  /** Context object containing the clients and projects */
  context: Context,
): ValidationResult<TimeEntryValidatorErrorPayloads> {
  const { clients, projects } = context
  const { durationMins: duration, projectId, clientId } = entry
  const project = projects.find(c => c.id === projectId)
  const client = clients.find(c => c.id === clientId)

  if (duration === 0) return fail("DURATION_IS_ZERO")
  if (duration > MAX_DURATION) return fail("DURATION_TOO_LARGE", { duration })
  if (duration < 0) return fail("DURATION_IS_NEGATIVE", { duration })

  if (!project) return fail("PROJECT_NOT_FOUND", { projectId })
  if (project.requiresClient && !clientId) return fail("CLIENT_REQUIRED_FOR_PROJECT", { projectId })

  if (clientId && !client) return fail("CLIENT_NOT_FOUND", { clientId })

  return VALID
}

export const fail = (
  msg: TimeEntryValidatorErrorCode,
  payload?: TimeEntryValidatorErrorPayload,
) => ({
  isValid: false,
  error: new TimeEntryValidatorError(msg, payload),
})

export class TimeEntryValidatorError extends ValidationError<TimeEntryValidatorErrorPayloads> {
  public type = "Time entry validation error"
}

type Context = {
  clients: Array<Omit<Client, "timestamp">>
  projects: Array<Omit<Project, "timestamp">>
}

type TimeEntryValidatorErrorPayloads = {
  PROJECT_NOT_FOUND: { projectId: string }
  CLIENT_NOT_FOUND: { clientId: string }
  CLIENT_REQUIRED_FOR_PROJECT: { projectId: string }
  DURATION_IS_ZERO: never
  DURATION_IS_NEGATIVE: { duration: number }
  DURATION_TOO_LARGE: { duration: number }
}

type TimeEntryValidatorErrorCode = keyof TimeEntryValidatorErrorPayloads
type TimeEntryValidatorErrorPayload = TimeEntryValidatorErrorPayloads[TimeEntryValidatorErrorCode]
