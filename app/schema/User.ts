import { Schema as S } from "@effect/schema"
import { Context, pipe, Effect as E } from "effect"
import { Cuid } from "./Cuid"
import { BaseError } from "./BaseError"

export const UserId = pipe(Cuid, S.brand("UserId"))
export type UserId = typeof UserId.Type

/** A user's record, including staff directory type information */
export class User extends S.Class<User>("User")({
  /** For members, this is the lf/auth userId. Otherwise contains their username as a placeholder. */
  id: UserId,

  userName: S.String,
  firstName: S.String,
  lastName: S.String,
  avatarUrl: S.String,

  /** Reference to the Automerge document containing their staff user info */
  documentId: S.String,

  /** If invited, we store the id so that when they're admitted we can associate their lf/auth user with their user document */
  invitationId: S.optional(S.String),
}) {
  get fullName() {
    return `${this.firstName} ${this.lastName}`
  }

  get lastFirst() {
    return `${this.lastName}, ${this.firstName}`
  }

  get initials() {
    return `${this.firstName[0]}${this.lastName[0]}`.toUpperCase()
  }
}

/** A user along with information regarding their team membership */
export class ExtendedUser extends User.extend<ExtendedUser>("ExtendedUser")({
  /** True if this is the currently logged in user's record */
  isSelf: S.Boolean,

  /** True if this user is a member of the team */
  isMember: S.Boolean,

  /** True if this user is an admin of the team */
  isAdmin: S.Boolean,

  /** The status of this user's invitation, if applicable */
  invitationStatus: S.optional(S.Literal("NOT_INVITED", "PENDING", "REVOKED", "EXPIRED")),

  // next:  If user is a member, include their member info - admin roles, keys, roles & devices
}) {}

// PROVIDER

/** Give this class a list of users and you can use it to look up userIds  */
export class UsersProvider {
  private readonly index: Record<UserId, User> = {}
  private readonly indexByUserName: Record<string, User> = {}

  constructor(private readonly users: User[]) {
    this.index = Object.fromEntries(users.map(user => [user.id, user])) // turn array into map by id
    this.indexByUserName = Object.fromEntries(users.map(user => [user.userName, user])) // turn array into map by id
  }

  getById = (userId: UserId) => {
    const user = this.index[userId]
    return user ? E.succeed(user) : E.fail(new UserIdNotFoundError({ userId }))
  }

  getByUserName = (userName: string) => {
    const user = this.indexByUserName[userName]
    return user ? E.succeed(user) : E.fail(new UserNameNotFoundError({ userName }))
  }
}

export class Users extends Context.Tag("Users")<Users, UsersProvider>() {}

// ERRORS

export class UserIdNotFoundError extends BaseError("UsersProvider/UserIdNotFound") {
  constructor(context: { userId: UserId }) {
    super(`The user ID ${context.userId} doesn't match a known user`, context)
  }
}
export class UserNameNotFoundError extends BaseError("UsersProvider/UserNameNotFound") {
  constructor(context: { userName: string }) {
    super(`The user name ${context.userName} doesn't match a known user`, context)
  }
}
