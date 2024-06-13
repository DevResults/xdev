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
  CLIENT_REQUIRED_FOR_PROJECT = "A client is required for this project",
  DURATION_IS_ZERO = "Duration cannot be zero",
  DURATION_IS_NEGATIVE = "Duration cannot be negative",
  DURATION_TOO_LARGE = "Duration cannot be over 12 hours",
}
