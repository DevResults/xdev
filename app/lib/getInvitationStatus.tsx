// unexplained false positives - eslint thinks `team.getInvitation()` returns `any`
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import { type InvitationStatus } from "types/types"
import { type Base58, type Team } from "@localfirst/auth"

export const getInvitationStatus = (team: Team, invitationId?: Base58): InvitationStatus => {
  if (!invitationId || !team.hasInvitation(invitationId)) return "NOT_INVITED"
  const { expiration, revoked } = team.getInvitation(invitationId)
  if (revoked) return "REVOKED"
  if (expiration < Date.now()) return "EXPIRED"
  return "PENDING"
}
