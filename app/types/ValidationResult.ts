export type ValidationResult = ValidResult | InvalidResult

export type InvalidResult = {
  isValid: false
  error: ValidationError
}

export type ValidResult = {
  isValid: true
}

export abstract class ValidationError<D = Record<string, any>> extends Error {
  public details?: D
  public abstract type: string

  constructor(message: string, details?: D) {
    super()
    this.message = message
    this.details = details
  }
}

export enum TimeEntryValidatorErrors {
  PROJECT_NOT_FOUND = "Project not found",
  CLIENT_NOT_FOUND = "Client not found",
  PROJECT_REQUIRES_CLIENT_BUT_NO_CLIENT_PROVIDED = "Project requires client but no client provided",
  DURATION_IS_ZERO = "Duration is 0. Please update it to be a valid amount of time",
  DURATION_IS_NEGATIVE = "Duration is negative. Please update it to be a valid amount of time",
  DURATION_OVER_12_H = "Duration is over 12hours limit. Please update the duration to be less than that",
}
