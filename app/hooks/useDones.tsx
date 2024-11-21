import { type LocalDate } from "@js-joda/core"
import type { DeepMutable, Mutable } from "effect/Types"
import { useRootDocument } from "hooks/useRootDocument"
import type { RootEncoded } from "schema/Root"
import {
  DoneEntry,
  type DoneEntryEncoded,
  type DoneEntryId,
  type DoneEntryInput,
} from "schema/DoneEntry"

export const useDones = () => {
  // `state` is our shared state. `state.dones` is a map of DoneEntryEncoded objects by id.
  const [state, changeState] = useRootDocument()

  const { doneEntries } = state
  const allDones = Object.values(doneEntries)

  return {
    // read

    /** Returns all the dones we know about. */
    all: () => allDones,

    /** Looks up a done by id. */
    find: (id: DoneEntryId) => doneEntries[id],

    /** Returns all the dones for the given date range. */
    forDateRange: (start: LocalDate, end: LocalDate) =>
      allDones
        .filter(d => start.compareTo(d.date) < 1 && d.date.compareTo(end) < 1)
        .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime()),

    // write

    /** */
    add(input: DoneEntryInput) {
      changeState(s => {
        const done = new DoneEntry(input)
        s.doneEntries[done.id] = DoneEntry.encode(done) as DeepMutable<DoneEntryEncoded>
      })
    },

    update(done: { id: DoneEntryId } & Partial<DoneEntry>) {
      changeState(({ doneEntries }) => {
        const d = doneEntries[done.id] as Mutable<DoneEntryEncoded>
        if (d) {
          if (done.content) d.content = done.content
          if (done.likes) d.likes = done.likes
        }
      })
    },

    /** */
    destroy(id: DoneEntryId) {
      changeState(s => {
        delete s.doneEntries[id]
      })
    },

    /** */
    destroyAll() {
      changeState((s: Mutable<RootEncoded>) => {
        s.doneEntries = {}
      })
    },
  }
}
