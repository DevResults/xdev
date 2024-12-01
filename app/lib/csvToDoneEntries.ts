import { Schema as S } from "@effect/schema"
import { createId } from "@paralleldrive/cuid2"
import { Effect as E } from "effect"
import { BaseError } from "schema/BaseError"
import { ProvidedContacts } from "schema/Contact"
import { DoneEntry, DoneEntryId } from "schema/DoneEntry"
import { csvToSchema } from "./parseCsv"

class DoneEntryCsvRow extends S.Class<DoneEntryCsvRow>("DoneEntryCsvRow")({
  userName: S.String,
  date: S.String,
  content: S.String,
}) {}

export const csvToDoneEntries = (csvData: string) =>
  E.gen(function* () {
    // Parse the CSV into DoneEntryCsvRow objects
    const [upstreamErrors, rows] = yield* csvToSchema(csvData, DoneEntryCsvRow)

    // Convert each DoneEntryCsvRow into a DoneEntry
    const [errors, entries] = yield* E.partition(rows, row => {
      const { input, index } = row
      return E.gen(function* () {
        const contacts = yield* ProvidedContacts
        const contact = yield* contacts.findBy("userName", row.userName.toLowerCase())

        return yield* S.decode(DoneEntry)({
          id: DoneEntryId.make(createId()),
          contactId: contact.id,
          date: row.date,
          content: row.content,
        })
      }).pipe(E.mapError(cause => new DoneEntryCsvParseError({ input, index }, cause)))
    })
    const allErrors = upstreamErrors
      .map(cause => {
        const { input, index } = cause.context
        return new DoneEntryCsvParseError({ input, index }, cause)
      })
      .concat(errors)
    return [allErrors, entries] as const
  })

export class DoneEntryCsvParseError extends BaseError("DoneEntryCsvParseError") {
  constructor(
    context: { input: string; index: number },
    public readonly cause: Error & { context?: Record<string, unknown> },
  ) {
    super(`Couldn't parse row ${context.index + 1}. ${adaptError(cause)}`, context)
  }
}

const adaptError = (error: Error) => {
  const { message } = error

  if (message.includes("could not be parsed as LocalDate")) {
    return "Invalid date."
  }

  if (message.includes("is missing")) {
    const field = /"([^"]+)"/.exec(message)?.[1]
    return `The field \`${field}\` is required.`
  }

  return message
}
