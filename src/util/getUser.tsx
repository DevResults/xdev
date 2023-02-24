import { type User } from "../types"
import { USERS } from "../users"

export const getUser = (userId: string): User => {
  const result = USERS.find(user => user.userId === userId)
  if (result === undefined) throw new Error(`User not found: ${userId}`)
  return result
}
