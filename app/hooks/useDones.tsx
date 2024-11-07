import { type LocalDate } from "@js-joda/core"
import type { Mutable } from "effect/Types"
import { useRootDocument } from "hooks/useRootDocument"
import { useMemo } from "react"
import {
  DoneEntry,
  type DoneEntryEncoded,
  type DoneEntryId,
  type DoneEntryInput,
} from "schema/DoneEntry"
import type { SharedState } from "types/types"

export const useDones = () => {
  // `state` is our shared state. `state.dones` is a map of DoneEntryEncoded objects by id.
  const [state, changeState] = useRootDocument()

  const decodedDones = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(state?.dones ?? {}).map(([id, done]) => [
          id, //
          DoneEntry.decode(done),
        ]),
      ),
    [state],
  )

  const allDones = Object.values(decodedDones)

  return {
    // read

    /** Returns all the dones we know about. */
    all: () => allDones,

    /** Looks up a done by id. */
    find: (id: DoneEntryId) => decodedDones[id],

    /** Returns all the dones for the given date range. */
    forDateRange: (start: LocalDate, end: LocalDate) =>
      allDones
        .filter(d => start.compareTo(d.date) < 1 && d.date.compareTo(end) < 1)
        .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime()),

    // write

    /** */
    add(input: DoneEntryInput) {
      changeState((s: SharedState) => {
        const done = new DoneEntry(input)
        s.dones[done.id] = DoneEntry.encode(done)
      })
    },

    update(done: { id: DoneEntryId } & Partial<DoneEntry>) {
      changeState(({ dones }) => {
        const d = dones[done.id] as Mutable<DoneEntryEncoded>
        if (d) {
          if (done.content) d.content = done.content
          if (done.likes) d.likes = done.likes
        }
      })
    },

    /** */
    destroy(id: DoneEntryId) {
      changeState((s: SharedState) => {
        delete s.dones[id]
      })
    },

    /** */
    destroyAll() {
      changeState((s: SharedState) => {
        s.dones = {}
      })
    },
  }
}
