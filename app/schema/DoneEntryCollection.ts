import { Collection } from "context/Database/Collection"
import { getSunday } from "lib/getSunday"
import { DoneEntry } from "./DoneEntry"
import type { TimeEntry } from "./TimeEntry"

export class DoneEntryCollection extends Collection<"doneEntries", DoneEntry> {
  override readonly name = "doneEntries" as const

  override readonly indexes = {
    date: { unique: false, accessor: (d: DoneEntry) => d.date.toString() },
    week: { unique: false, accessor: (d: DoneEntry) => getSunday(d.date).toString() },
    year: { unique: false, accessor: (d: DoneEntry) => d.date.year().toString() },
    contactId: { unique: false },
  } as const

  override readonly encode = DoneEntry.encode
}
