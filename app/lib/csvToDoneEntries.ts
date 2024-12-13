import { Schema as S } from "@effect/schema"
import { createId } from "@paralleldrive/cuid2"
import { Effect as E } from "effect"
import { BaseError } from "schema/BaseError"
import { type ContactId } from "schema/Contact"
import { ProvidedContacts } from "schema/ContactCollection"
import { DoneEntry, DoneEntryId } from "schema/DoneEntry"
import { csvToSchema } from "./parseCsv"

class DoneEntryCsvRow extends S.Class<DoneEntryCsvRow>("DoneEntryCsvRow")({
  userName: S.String,
  date: S.String,
  content: S.String,
  likes: S.String,
  timestamp: S.String,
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

        // `likes` comes in as as serialized array of user names; need to convert that to contactIDs
        const likesUserNames = JSON.parse(row.likes) as string[]
        const likes = [] as ContactId[]
        for (const userName of likesUserNames) {
          const contact = yield* contacts.findBy("userName", userName.toLowerCase())
          likes.push(contact.id)
        }

        return yield* S.decode(DoneEntry)({
          id: DoneEntryId.make(createId()),
          contactId: contact.id,
          date: row.date,
          content: row.content,
          likes,
          timestamp: Number(row.timestamp),
        })
      }).pipe(E.mapError(cause => new DoneEntryCsvParseError({ input, index }, cause)))
    })
    const allErrors = [
      ...upstreamErrors.map(cause => {
        const { input, index } = cause.context
        return new DoneEntryCsvParseError({ input, index }, cause)
      }),
      ...errors,
    ]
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
