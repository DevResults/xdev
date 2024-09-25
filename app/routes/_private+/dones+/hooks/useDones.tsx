import { LocalDate } from "@js-joda/core"
import { createId } from "@paralleldrive/cuid2"
import { useAuth } from "hooks/useAuth"
import { useRootDocument } from "hooks/useRootDocument"
import type { ExtendedArray, SharedState } from "types/types"
import { type UserId } from "schema/User"
import { useMemo } from "react"
import { Schema } from "@effect/schema"
import {
  DoneEntry,
  type DoneEntryEncoded,
  type CreateDoneEntry,
  type DoneEntryId,
} from "../schema/DoneEntry"

export const useDones = () => {
  const { user } = useAuth()
  const { userId } = user

  // `state` is our shared state. `state.dones` is a list of ids
  const [state, changeState] = useRootDocument()

  const allDones = useMemo(
    () => (state?.dones ?? []).map(done => Schema.decodeSync(DoneEntry)(done)),
    [state],
  )

  // READ

  /** Returns all dones we know about  */
  const all = () => {
    return allDones
  }

  const find = (id: string) => {
    return allDones.find(d => d.id === id)
  }

  /** Returns all dones for the given date range */
  const forDateRange = (start: LocalDate | string, end: LocalDate | string) => {
    const sStart = start instanceof LocalDate ? start : LocalDate.parse(start)
    const sEnd = end instanceof LocalDate ? end : LocalDate.parse(end)
    return all()
      .filter(d => sStart.compareTo(d.date) < 1 && d.date.compareTo(sEnd) < 1)
      .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())
  }

  // WRITE

  /** Adds a done for a specified user */
  const add = ({ content, date, userId, likes = [] }: CreateDoneEntry) => {
    // update state with new done
    changeState((s: SharedState) => {
      const done: DoneEntry = new DoneEntry({
        id: createId() as DoneEntryId,
        content,
        date,
        userId,
        likes,
        timestamp: new Date(),
      })

      s.dones.push(Schema.encodeSync(DoneEntry)(done))
    })
  }

  /** Adds a done for the current user */
  const addForCurrentUser = (content: string, date: LocalDate) => {
    add({
      content,
      date,
      userId: userId as UserId,
      likes: [],
    })
  }

  /** Removes the done with the given id */
  const destroy = (id: string) => {
    changeState((s: SharedState) => {
      const dones = s.dones as ExtendedArray<DoneEntryEncoded>
      const index = dones.findIndex(d => d.id === id)
      dones.deleteAt(index)
    })
  }

  /** Removes all dones */
  const destroyAll = () => {
    changeState((s: SharedState) => {
      s.dones = []
    })
  }

  // It would be better to have a single `update(done)` method but this is what I could get working quickly
  const updateContent = (done: DoneEntry) => {
    changeState((s: SharedState) => {
      const dones = s.dones as ExtendedArray<DoneEntryEncoded>
      const index = dones.findIndex(d => d.id === done.id)
      s.dones[index] = {
        ...s.dones[index],
        content: done.content,
      }
    })
  }

  const updateLikes = (done: DoneEntry) => {
    changeState((s: SharedState) => {
      const dones = s.dones as ExtendedArray<DoneEntryEncoded>
      const index = dones.findIndex(d => d.id === done.id)
      s.dones[index] = {
        ...s.dones[index],
        likes: done.likes,
      }
    })
  }

  return {
    // read
    all,
    find,
    forDateRange,

    // write
    add,
    addForCurrentUser,
    destroy,
    destroyAll,
    updateContent,
    updateLikes,
  }
}
