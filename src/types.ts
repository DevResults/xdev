import { DocumentId } from "automerge-repo"

/** Inside an Automerge change function, any arrays found on the document have these utility functions */
export interface ExtendedArray<T> extends Array<T> {
  insertAt(index: number, ...args: T[]): ExtendedArray<T>
  deleteAt(index: number, numDelete?: number): ExtendedArray<T>
}

export interface SharedState {
  todos: DocumentId[]
  dones: DocumentId[]
}

export interface LocalState {
  filter: Filter
  userId: string | null
}

export interface TodoData {
  id: DocumentId
  content: string
  completed: boolean
}

export interface DoneData {
  id: DocumentId
  content: string
  userId: string
  date: string // yyyy-mm-dd
  // TODO: maybe use JodaTime or something?
  // clientId: string
}

export const Filter = {
  all: "all",
  incomplete: "incomplete",
  completed: "completed",
} as const
export type Filter = typeof Filter[keyof typeof Filter]

export interface User {
  userId: string
  avatarUrl: string
  firstName: string
  lastName: string
}
