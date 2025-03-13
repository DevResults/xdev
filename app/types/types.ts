import type { Icon } from "./icons"

/** Unix timestamp (nominal type) */
export type Timestamp = number & { __timeStamp: true }

/** ExtendedArray is the type of an array inside an Automerge change function. Automerge adds the
 * utility functions `insertAt` and `deleteAt`. */
export type ExtendedArray<T> = {
  insertAt(index: number, ...args: T[]): ExtendedArray<T>
  deleteAt(index: number, numDelete?: number): ExtendedArray<T>
} & T[]

/** LocalState contains any non-shared state data that we want to persist in local storage.  */
export type LocalState = {
  spaceKey?: string // we assume one space per domain
  invitationCode?: string // to make invitation a little smoother
}

export type InvitationStatus = "NOT_INVITED" | "PENDING" | "REVOKED" | "EXPIRED"

export type NavItem = {
  name: string
  to: string
  icon: Icon
}

/** A CollectionItem is an object with an id */
export type CollectionItem = {
  [key: string]: any
  id: string
}

/** Matches the name of any string-valued property of T */
export type StringKeyOf<Item extends CollectionItem> = {
  [K in keyof Item]: Item[K] extends string ? K & string : never
}[keyof Item]

// TYPE UTILITIES

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<T>
