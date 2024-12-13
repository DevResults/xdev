// unexplained false positives - eslint thinks `randomKey()` returns `any`
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import type { UnixTimestamp } from "@localfirst/auth"
import { getShareId } from "@localfirst/auth-provider-automerge-repo"
import { randomKey } from "@localfirst/crypto"
import { useTeam } from "hooks/useTeam"
import { MINUTE } from "lib/constants"
import { useEffect, useState } from "react"
import { type ExtendedContact } from "schema/ExtendedContact"

export function useDeviceInvitationGenerator(contact?: ExtendedContact) {
  const [invitationCode, setInvitationCode] = useState<string>()

  const { team } = useTeam()

  useEffect(() => {
    if (!invitationCode) {
      const seed = randomKey(4)

      // Create an invitation that expires in 30 minutes
      const expiration = (Date.now() + 30 * MINUTE) as UnixTimestamp

      // we'll need this for revocation
      const { id } = team.inviteDevice({ seed, expiration }) // eslint-disable-line unused-imports/no-unused-vars

      // The "invitation code" that we pass to the device is the shareId + the invitation seed
      const shareId = getShareId(team)
      setInvitationCode(`${shareId}${seed}`)
    }
  }, [contact, invitationCode])

  return invitationCode
}
