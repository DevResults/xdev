import { DayOfWeek, LocalTime } from "@js-joda/core"
import { DocumentId } from "automerge-repo"

/** Inside an Automerge change function, any arrays found on the document have these utility functions */
export interface ExtendedArray<T> extends Array<T> {
  insertAt(index: number, ...args: T[]): ExtendedArray<T>
  deleteAt(index: number, numDelete?: number): ExtendedArray<T>
}

export interface SharedState {
  dones: DocumentId[]
}

export interface LocalState {
  userId?: string
}

export interface DoneData {
  id: DocumentId
  content: string
  userId: string
  date: string

  // At some point will want to be associate Dones with projects or clients
  // clientId: string // subdomain? projectId?
}

export interface User {
  userId: string
  avatarUrl: string
  firstName: string
  lastName: string
  notifications: ReminderNotification[]
}

export interface ReminderNotification {
  content: string
  dayOfWeek: DayOfWeek
  when: LocalTime
}
