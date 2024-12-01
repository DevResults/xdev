import { Data } from "effect"

// export const BaseError = <Context extends Record<string, unknown>>(tag: string) => {
//   abstract class CustomError extends Data.TaggedError(tag) {
//     constructor(
//       public message: string,
//       public context: Context,
//     ) {
//       super()
//     }
//   }
//   return CustomError
// }

export const BaseError = <Context extends Record<string, unknown>>(tag: string) => {
  abstract class CustomError extends Data.TaggedError(tag) {
    constructor(
      public message: string,
      public readonly context: Context,
      public readonly cause?: Error,
    ) {
      super()
    }
  }
  return CustomError
}
