import { type Client, type Project, type TimeEntry } from "types/types"
import { ValidationError, type ValidationResult } from "types/ValidationResult"

const DURATION_12_HOURS = 12 * 60

/***
 * Function isValid (TimeEntry)
 * Checks if a given entry of type {@link TimeEntry} is valid
 * The following rules are considered here:
 * - An entry with an unknown project is not valid
 * - An entry with an unknown client is not valid
 * - An entry with a negative duration is not valid
 * - An entry with a duration of over 12 hours is not valid
 * - An entry with an empty or zero duration is not valid
 * - An entry tagged with a project that has requireClient:true and no client tag is not valid
 * entry: A TimeEntry entity to be validated
 * return: An entry of type {@link ValidationResult} with validation result information
 * ***/
export function isValid(entry: TimeEntry, context: Context): ValidationResult {
  const { clients, projects } = context
  const getClient = (clientId: string) => {
    return clients.find(c => c.id === clientId)
  }

  const getProject = (projectId: string) => {
    return projects.find(c => c.id === projectId)
  }

  let isValid = false
  let errorMessage = ""
  if (entry.projectId) {
    const currentProject = getProject(entry.projectId)
    if (currentProject) {
      if (currentProject.requiresClient) {
        if (entry.clientId) {
          const currentClient = getClient(entry.clientId)
          isValid = Boolean(currentClient)
          errorMessage = isValid ? "" : TimeEntryValidatorErrors.CLIENT_NOT_FOUND
        } else {
          isValid = false
          errorMessage = TimeEntryValidatorErrors.CLIENT_REQUIRED_FOR_PROJECT
        }
      } else {
        isValid = true
      }
    } else {
      isValid = false
      errorMessage = TimeEntryValidatorErrors.PROJECT_NOT_FOUND
    }
  } else if (entry.clientId) {
    const currentClient = getClient(entry.clientId)
    if (currentClient) {
      isValid = true
    } else {
      isValid = false
      errorMessage = TimeEntryValidatorErrors.CLIENT_NOT_FOUND
    }
  }

  // We only check the duration in case other checks are looking good
  // because for now duration can't be null on TimeEntry
  if (isValid) {
    if (entry.durationMins === 0) {
      isValid = false
      errorMessage = TimeEntryValidatorErrors.DURATION_IS_ZERO
    } else if (entry.durationMins > 0 && entry.durationMins <= DURATION_12_HOURS) {
      isValid = true
    } else if (entry.durationMins < 0) {
      isValid = false
      errorMessage = TimeEntryValidatorErrors.DURATION_IS_NEGATIVE
    } else {
      isValid = false
      errorMessage = TimeEntryValidatorErrors.DURATION_TOO_LARGE
    }
  }

  const result: ValidationResult =
    isValid ?
      { isValid }
    : {
        isValid,
        error: new TimeEntryValidatorError(errorMessage),
      }

  return result
}

type Context = {
  clients: Array<Omit<Client, "timestamp">>
  projects: Array<Omit<Project, "timestamp">>
}

export class TimeEntryValidatorError extends ValidationError {
  public type = "Time entry validation error"
}

export enum TimeEntryValidatorErrors {
  PROJECT_NOT_FOUND = "Project not found",
  CLIENT_NOT_FOUND = "Client not found",
  CLIENT_REQUIRED_FOR_PROJECT = "A client is required for this project",
  DURATION_IS_ZERO = "Duration cannot be zero",
  DURATION_IS_NEGATIVE = "Duration cannot be negative",
  DURATION_TOO_LARGE = "Duration cannot be over 12 hours",
}
