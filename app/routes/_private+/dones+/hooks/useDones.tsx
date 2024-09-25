import type { LocalDate } from "@js-joda/core"
import { createId } from "@paralleldrive/cuid2"
import { useAuth } from "hooks/useAuth"
import { useRootDocument } from "hooks/useRootDocument"
import type { DoneData, ExtendedArray, PartialDoneData, SharedState, Timestamp } from "types/types"

export const useDones = () => {
  const { user } = useAuth()
  const { userId } = user

  // `state` is our shared state. `state.dones` is a list of ids
  const [state, changeState] = useRootDocument()

  // READ

  /** Returns all dones we know about  */
  const all = () => {
    return state?.dones ?? []
  }

  const find = (id: string) => {
    return state?.dones?.find(d => d.id === id)
  }

  /** Returns all dones for the given date range */
  const forDateRange = (start: LocalDate | string, end: LocalDate | string) => {
    const sStart = start.toString()
    const sEnd = end.toString()
    return all()
      .filter(d => d.date >= sStart && d.date <= sEnd)
      .sort((a, b) => a.timestamp - b.timestamp)
  }

  // WRITE

  /** Adds a done for a specified user */
  const add = ({ content, date, userId, likes = [] }: PartialDoneData) => {
    // update state with new done
    changeState((s: SharedState) => {
      s.dones.push({
        id: createId(),
        content,
        date,
        userId,
        likes,
        timestamp: Date.now() as Timestamp,
      })
    })
  }

  /** Adds a done for the current user */
  const addForCurrentUser = (content: string, date: LocalDate) => {
    add({
      content,
      date: date.toString(),
      userId,
      likes: [],
    })
  }

  /** Removes the done with the given id */
  const destroy = (id: string) => {
    changeState((s: SharedState) => {
      const dones = s.dones as ExtendedArray<DoneData>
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
  const updateContent = (done: DoneData) => {
    changeState((s: SharedState) => {
      const dones = s.dones as ExtendedArray<DoneData>
      const index = dones.findIndex(d => d.id === done.id)
      s.dones[index].content = done.content
    })
  }

  const updateLikes = (done: DoneData) => {
    changeState((s: SharedState) => {
      const dones = s.dones as ExtendedArray<DoneData>
      const index = dones.findIndex(d => d.id === done.id)
      s.dones[index].likes = done.likes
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
