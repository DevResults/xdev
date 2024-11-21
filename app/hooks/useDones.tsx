import { type LocalDate } from "@js-joda/core"
import { DoneEntry, type DoneEntryId, type DoneEntryInput } from "schema/DoneEntry"
import { useDatabase } from "./useDatabase"

export const useDones = () => {
  const { doneEntries } = useDatabase()

  return {
    // read

    /** Returns all the dones we know about. */
    all: () => doneEntries.all(),

    /** Looks up a done by id. */
    find: (id: DoneEntryId) => doneEntries.find(id),

    /** Returns all the dones for the given date range. */
    forDateRange: (start: LocalDate, end: LocalDate) =>
      doneEntries
        .all()
        .filter(d => start.compareTo(d.date) < 1 && d.date.compareTo(end) < 1)
        .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime()),

    // write

    /** */
    add(input: DoneEntryInput) {
      const done = new DoneEntry(input)
      doneEntries.add(done)
    },

    update(done: { id: DoneEntryId } & Partial<DoneEntry>) {
      doneEntries.update(done)
    },

    /** */
    destroy(id: DoneEntryId) {
      doneEntries.destroy(id)
    },

    /** */
    destroyAll() {
      doneEntries.destroyAll()
    },
  }
}
