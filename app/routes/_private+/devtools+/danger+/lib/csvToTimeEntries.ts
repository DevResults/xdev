import { Schema as S } from "@effect/schema"
import { createId } from "@paralleldrive/cuid2"
import { parse } from "csv-parse/sync"
import { Effect as E } from "effect"
import { BaseError } from "schema/BaseError"
import { ProvidedClients } from "schema/Client"
import { ProvidedContacts } from "schema/Contact"
import { ProvidedProjects } from "schema/Project"
import { TimeEntry, type TimeEntryEncoded, type TimeEntryId } from "schema/TimeEntry"

class TimeEntryCsvRow extends S.Class<TimeEntryCsvRow>("TimeEntryCsvRow")({
  userName: S.String,
  date: S.String,
  duration: S.NumberFromString,
  project: S.String,
  client: S.String,
  description: S.String,
}) {}

const csvRows = (csvData: string) => {
  const options = {
    columns: ["userName", "date", "duration", "project", "client", "description"],
    skip_empty_lines: true,
    relax_column_count: true,
    rtrim: true,
    ltrim: true,
  }

  const parsedRows = parse(csvData, options) as Array<{
    userName: string
    date: string
    duration: string
    project: string
    client: string
    description: string
  }>

  return E.all(parsedRows.map(row => S.decode(TimeEntryCsvRow)(row)))
}

export const csvRowToTimeEntry = (row: TimeEntryCsvRow) =>
  E.gen(function* () {
    const contacts = yield* ProvidedContacts
    const projects = yield* ProvidedProjects
    const clients = yield* ProvidedClients

    const contact = yield* contacts.findBy("userName", row.userName.toLowerCase())
    const project = yield* projects.findByCode(row.project)

    const client = row.client.length > 0 ? yield* clients.findBy("code", row.client) : undefined
    const duration = row.duration * 60
    const encoded: TimeEntryEncoded = {
      id: createId() as TimeEntryId,
      date: row.date,
      duration,
      project: project.id,
      client: client?.id,
      contactId: contact.id,
      timestamp: Date.now(),
      description: row.description,
      input: "",
    }
    return yield* S.decode(TimeEntry)(encoded)
  })

export const csvToTimeEntries = (csvData: string) =>
  E.gen(function* () {
    const rows = yield* csvRows(csvData)

    return yield* E.partition(rows, (row: TimeEntryCsvRow) =>
      E.gen(function* () {
        const entry = yield* E.either(csvRowToTimeEntry(row))
        return yield* E.mapBoth(entry, {
          onFailure: error => new CsvParseError({ row }, error),
          onSuccess: entry => entry,
        })
      }),
    )
  })

/** Wraps the underlying error, adding the row that caused the error to context */
export class CsvParseError extends BaseError("csvRowToTimeEntry/TimeEntryCsvParseError") {
  constructor(
    context: { row: TimeEntryCsvRow },
    public readonly cause: Error,
  ) {
    const causeContext = "context" in cause ? (cause.context as Record<string, unknown>) : {}
    const mergedContext = {
      ...causeContext,
      ...context,
    }
    super(
      `Couldn't parse CSV to TimeEntry in row ${JSON.stringify(context.row, null, 2)}\n${cause.name}: ${cause.message}`,
      mergedContext,
    )
  }
}
