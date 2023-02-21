import type { DocumentId } from "automerge-repo"

/** Unix timestamp (nominal type) */
export type Timestamp = number & { __timeStamp: true }

/** ExtendedArray is the type of an array inside an Automerge change function. Automerge adds the
 * utility functions `insertAt` and `deleteAt`. */
export type ExtendedArray<T> = {
  insertAt(index: number, ...args: T[]): ExtendedArray<T>
  deleteAt(index: number, numDelete?: number): ExtendedArray<T>
} & T[]

/** SharedState is the type of the root document in our Automerge Repo. */
export type SharedState = {
  dones: DocumentId[]
}

/** LocalState contains any non-shared state data that we want to persist in local storage.  */
export type LocalState = {
  userId?: string
  week: { start: string; end: string }
}

/** An individual "done" item. */
export type DoneData = {
  id: DocumentId
  content: string
  userId: string
  date: string
  likes: string[] // userId is string right now (will be documentId eventually)

  // At some point will want to be associate Dones with projects or clients
  // clientId: string // subdomain? projectId?

  timestamp: Timestamp
}

/**
 * To add a Done, you need content, date and userId.
 */
export type PartialDoneData = Omit<
  Optional<
    DoneData,
    // Likes are optional (defaults to empty array)
    "likes"
  >,
  // You don't provide id or timestamp, because those are generated
  "id" | "timestamp"
>

/** An individual user. */
export type User = {
  userId: string
  avatarUrl: string
  firstName: string
  lastName: string
}

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<T>
