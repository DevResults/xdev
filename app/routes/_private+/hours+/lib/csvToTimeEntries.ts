import { Schema as S } from "@effect/schema"
import { createId } from "@paralleldrive/cuid2"
import { parse } from "csv-parse/sync"
import { Effect as E } from "effect"
import { Clients } from "schema/Client"
import { Projects } from "schema/Project"
import { TimeEntry, type TimeEntryEncoded, type TimeEntryId } from "schema/TimeEntry"
import { Contacts } from "schema/Contact"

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

export const csvToTimeEntries = (csvData: string) =>
  E.gen(function* () {
    const rows = yield* csvRows(csvData)
    const entries: TimeEntry[] = []
    const contacts = yield* Contacts
    const projects = yield* Projects
    const clients = yield* Clients
    for (const row of rows) {
      const contact = yield* contacts.getByUserName(row.userName)

      const project = yield* projects.getByCode(row.project)
      const client = row.client.length > 0 ? yield* clients.getByCode(row.client) : undefined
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
      const decoded = yield* S.decode(TimeEntry)(encoded)
      entries.push(decoded)
    }

    return entries
  })
