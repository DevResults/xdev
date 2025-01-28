import { Collection } from "context/Database/Collection"
import { getSunday } from "lib/getSunday"
import { TimeEntry } from "./TimeEntry"

export class TimeEntryCollection extends Collection<"timeEntries", TimeEntry> {
  override readonly name = "timeEntries" as const

  override readonly indexes = {
    date: { unique: false, accessor: (e: TimeEntry) => e.date.toString() },
    week: { unique: false, accessor: (e: TimeEntry) => getSunday(e.date).toString() },
    year: { unique: false, accessor: (e: TimeEntry) => getSunday(e.date).year().toString() },
    userName: { unique: false },
    contact: { unique: false, accessor: (e: TimeEntry) => e.contactId as string },
    project: { unique: false, accessor: (e: TimeEntry) => e.project.id as string },
    client: { unique: false, accessor: (e: TimeEntry) => e.client?.id as string },
  } as const

  override readonly encode = TimeEntry.encode
}
