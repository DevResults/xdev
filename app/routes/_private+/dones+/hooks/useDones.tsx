import { type LocalDate } from "@js-joda/core"
import { useTeam } from "hooks/useTeam"
import { useRootDocument } from "hooks/useRootDocument"
import { useMemo } from "react"
import type { UserId } from "schema/User"
import type { SharedState } from "types/types"
import { DoneEntry, type DoneEntryEncoded, type DoneEntryId } from "../schema/DoneEntry"

export const useDones = () => {
  const { user } = useTeam()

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
    add(input: { content: string; date: LocalDate; userId?: UserId }) {
      const {
        content, //
        date,
        userId = user.userId as UserId,
      } = input
      changeState((s: SharedState) => {
        const done = new DoneEntry({ content, date, userId })
        s.dones[done.id] = DoneEntry.encode(done)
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

    update(done: { id: DoneEntryId } & Pick<DoneEntry, "content" | "likes">) {
      changeState(({ dones }) => {
        const d = dones[done.id] as Mutable<DoneEntryEncoded>
        if (d) {
          if (done.content) d.content = done.content
          if (done.likes) d.likes = done.likes
        }
      })
    },
  }
}

// change readonly properties to mutable
type Mutable<T> = {
  -readonly [P in keyof T]: T[P]
}
