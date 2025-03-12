import type { DocumentId } from "@automerge/automerge-repo"
import type * as Auth from "@localfirst/auth"
import type { AuthProvider, ShareId } from "@localfirst/auth-provider-automerge-repo"
import { type DoneEntryEncoded, type DoneEntryId } from "schema/DoneEntry"
import type { Icon } from "./icons"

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
  dones: Record<DoneEntryId, DoneEntryEncoded>
  contacts: DocumentId[]
}

/** AuthState contains data about our @localfirst/auth user, device, and team */
export type AuthState = {
  device: Auth.DeviceWithSecrets
  user: Auth.UserWithSecrets
  team: Auth.Team
  auth: AuthProvider
}

/** LocalState contains any non-shared state data that we want to persist in local storage.  */
export type LocalState = {
  userName?: string // the user's name (not the same as the user's id)
  device?: Auth.DeviceWithSecrets // the local lf/auth device
  user?: Auth.UserWithSecrets // the local lf/auth user
  shareId?: ShareId // truncated lf/auth team id
  rootDocumentId?: DocumentId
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
