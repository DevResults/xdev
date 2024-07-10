import type { DocumentId } from "@automerge/automerge-repo"
import type { LocalDate } from "@js-joda/core"
import type * as Auth from "@localfirst/auth"
import { type Member } from "@localfirst/auth"
import type { AuthProvider, ShareId } from "@localfirst/auth-provider-automerge-repo"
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
  dones: DocumentId[]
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

/** An individual "done" item. */
export type DoneData = {
  id: DocumentId
  content: string
  userId: string
  date: string
  likes: string[] // userId is string right now (will be DocumentId eventually)

  // At some point will want to be associate Dones with projects or clients
  // clientId: string // subdomain? projectId?

  timestamp: Timestamp
}

/**
 * To add a Done, you need content, date and userId.
 */
export type PartialDoneData = Omit<
  // Likes are optional (defaults to empty array)
  Optional<DoneData, "likes">,
  // You don't provide url or timestamp, because those are generated
  "id" | "timestamp"
>

/** Represents a customer of the company  */
export type Client = {
  id: string
  /** The display code for the `Client`. Used for imports and references */
  code: string
  /** A free-text field for describing the client */
  description?: string
  /** Optional: The parent organization for the client. Used to group clients together (e.g. instances for an enterprise customer) */
  organization?: string
  /** Internal automerge timestamp */
  timestamp?: Timestamp
}

/** A "project" for categorizing a TimeEntry */
export type Project = {
  id: string
  /** The display code for the `Project`. Used for imports and references */
  code: string
  /** A free-text field for describing the project */
  description?: string
  /** If `true`, a {@link Client} code will be required for an associated {@link TimeEntry} */
  requiresClient?: boolean
  /** Internal automerge timestamp */
  timestamp?: Timestamp
}

/** An individual entry for hours tracking */
export type TimeEntry = {
  id: string
  /** Reference to the {@link Contact} that the entry belongs to */
  userId: string
  /** `LocalDate` of when the entry occurred */
  date: LocalDate
  /** The duration of the time entry in minutes */
  durationMins: number
  /** Reference to the {@link Project} assigned to the entry */
  projectId: string
  /** Reference to the {@link Client} assigned to the entry */
  clientId?: string
  /** Notes about what happened during the entry */
  description?: string
  /** Internal automerge timestamp */
  timestamp?: Timestamp
}

/** The "staff directory" record of a user. */
export type Contact = {
  /** Reference to the Automerge document containing their staff contact info */
  documentId: DocumentId

  /**
   * If this contact is a member, this is their localfirst/auth userId. If not, this
   * contains their first name as a placeholder.
   */
  userId: string

  /** TODO replace this with a reference to a blob stored locally */
  avatarUrl: string

  firstName: string

  lastName: string

  // ... other staff directory fields will go here

  /**
   * If this contact has been invited to the team, we store the invitation id so that when they're
   * admitted we can associate their localfirst/auth user with their contact document
   */
  invitationId?: Auth.Base58
}

export type InvitationStatus = "NOT_INVITED" | "PENDING" | "REVOKED" | "EXPIRED"

/** A contact along with information regarding their team membership */
export type ExtendedContact = Contact & {
  /** True if this is the currently logged in user's record */
  isSelf: boolean

  /** first last */
  fullName: string

  /** True if this contact is a member of the team */
  isMember: boolean

  /** True if this contact is an admin of the team */
  isAdmin: boolean

  /** The status of this contact's invitation, if applicable */
  invitationStatus?: InvitationStatus
} & (
    | Member // If contact is a member, includes their admin roles, keys, roles & devices
    | Record<string, unknown>
  )

export type NavItem = {
  name: string
  to: string
  icon: Icon
}

// TYPE UTILITIES

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<T>
