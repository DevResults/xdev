import { AutomergeUrl, DocumentId } from "@automerge/automerge-repo"
import type {
  LocalFirstAuthProvider,
  ShareId,
} from "@automerge/automerge-repo-auth-localfirst"
import * as Auth from "@localfirst/auth"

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
  dones: AutomergeUrl[]
}

/** AuthState contains data about our @localfirst/auth user, device, and team */
export type AuthState = {
  device: Auth.DeviceWithSecrets
  user: Auth.UserWithSecrets
  team: Auth.Team
  auth: LocalFirstAuthProvider
}

/** LocalState contains any non-shared state data that we want to persist in local storage.  */
export type LocalState = {
  // auth state:
  userName?: string // the user's name (not the same as the user's id)
  device?: Auth.DeviceWithSecrets // the local lf/auth device
  user?: Auth.UserWithSecrets // the local lf/auth user
  teamId?: ShareId // the local lf/auth team's id
  rootDocumentId?: DocumentId

  // dones state:
  week: { start: string; end: string }
}

/** An individual "done" item. */
export type DoneData = {
  id: AutomergeUrl
  content: string
  userId: string
  date: string
  likes: string[] // userId is string right now (will be AutomergeUrl eventually)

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

/** An individual user. */
export type User = {
  userId: string
  avatarUrl: string
  firstName: string
  lastName: string
}

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<T>
