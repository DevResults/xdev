type ErrorPayload = Record<string, any>

export type ValidationResult<D extends ErrorPayload> = ValidResult | InvalidResult<D>

export type InvalidResult<D extends ErrorPayload> = {
  isValid: false
  error: ValidationError<D>
}

export const VALID = { isValid: true }

export type ValidResult = typeof VALID

export abstract class ValidationError<D extends ErrorPayload, K extends keyof D = keyof D> {
  public abstract type: string

  constructor(
    public message: K,
    public details?: D[K],
  ) {
    this.message = message
    this.details = details
  }
}

// type guard
export function isInvalidResult<D extends ErrorPayload>(
  result: ValidationResult<D>,
): result is InvalidResult<D> {
  return !result.isValid
}
