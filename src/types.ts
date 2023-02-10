import type { DocumentId } from "automerge-repo"

/** Inside an Automerge change function, any arrays found on the document have these utility functions */
export type ExtendedArray<T> = {
  insertAt(index: number, ...args: T[]): ExtendedArray<T>
  deleteAt(index: number, numDelete?: number): ExtendedArray<T>
} & T[]

export type SharedState = {
  dones: DocumentId[]
}

export type LocalState = {
  userId?: string
  week: { start: string; end: string }
}

export type DoneData = {
  id: DocumentId
  content: string
  userId: string
  date: string
  likes: string[] // userId is string right now (will be documentId eventually)

  // At some point will want to be associate Dones with projects or clients
  // clientId: string // subdomain? projectId?
}

export type User = {
  userId: string
  avatarUrl: string
  firstName: string
  lastName: string
}
