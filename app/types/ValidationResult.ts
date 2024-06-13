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
