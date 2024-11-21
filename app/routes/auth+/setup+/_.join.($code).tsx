// unexplained false positives - eslint thinks `Auth.createUser()` returns `any`
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import { eventPromise } from "@herbcaudill/eventemitter42"
import * as Auth from "@localfirst/auth"
import { createUser } from "@localfirst/auth"
import { type AuthErrorType } from "@localfirst/auth-provider-automerge-repo"
import { useNavigate, useParams } from "@remix-run/react"
import { createDevice, type UserInfo } from "context/Auth/createDevice"
import { getRootDocumentIdFromTeam } from "context/Auth/getRootDocumentIdFromTeam"
import { initializeAuthRepo } from "context/Auth/initializeAuthRepo"
import { parseInvitationCode } from "context/Auth/parseInvitationCode"
import { useDatabase } from "hooks/useDatabase"
import { useLocalState } from "hooks/useLocalState"
import { withTimeout } from "lib/withTimeout"
import { useState } from "react"
import { Contact, type ContactId } from "schema/Contact"
import type { Root } from "schema/Root"
import { InvitationForm } from "ui/InvitationForm"
import { load } from "./lib/load"

export default function JoinTeam() {
  const { userName = "", update } = useLocalState()
  const navigate = useNavigate()
  const invitationCodeFromUrl = useParams().code
  const [error, setError] = useState<string | undefined>(undefined)

  // hooks ↑

  const joinWithCode = async (invitationCode: string) => {
    const user = createUser(userName)
    const device = createDevice(user as UserInfo)

    const { auth, repo } = await initializeAuthRepo({ user, device })

    const { shareId, invitationSeed } = parseInvitationCode(invitationCode)

    // Add the invitation to the auth provider, which will try to use it to connect with
    // any peers that are members of the team.

    await auth.addInvitation({ shareId, invitationSeed, userName }).catch(error => {
      switch (error.name as AuthErrorType) {
        case "INVALID_INVITATION_CODE": {
          throw new Error("That code doesn't look right! Did you mistype it?")
        }

        default: {
          throw error
        }
      }
    })

    auth.on("remoteError", error => {
      setError(error.message)
      // throw new Error(error.message)
    })
    auth.on("localError", error => {
      setError(error.message)
      // throw new Error(error.message)
    })

    const { team } = await withTimeout(eventPromise(auth, "joined"), {
      timeout: 5000,
      message: "We weren't able to connect. Not sure why - maybe try again later?",
    })

    // At this point, we still don't know who we are 😳 - specifically, which contact document is
    // ours. When we were invited, our invitation ID was recorded on our contact document. We can
    // use our invitation seed to derive our invitation ID, and then look up our contact document.

    // Our invitation ID was originally derived from the invitation seed; we can use the same method
    // to derive it again.
    const invitationId = Auth.invitation.deriveId(invitationSeed)

    // Now we need the contact document that's linked to our invitation. We can't use `useTeam`
    // here because it relies on auth context already existing. But we do have the repo, and we can
    // get the root document ID from the team, and get the list of contacts from there.
    const rootDocumentId = getRootDocumentIdFromTeam(team)
    const rootDoc = await load<Root>(repo, rootDocumentId)
    const rootDocHandle = repo.find<Root>(rootDocumentId)

    const ourContact = Object.values(rootDoc.contacts).find(c => c.invitationId === invitationId)
    if (!ourContact)
      throw new Error(`Didn't find a contact containing our invitation ID ${invitationId}`)

    // Update the contact with our new user ID

    const oldId = ourContact.id
    const newId = user.userId as ContactId
    rootDocHandle.update(s => {
      s.contacts[newId] = new Contact({ ...ourContact, id: newId })
      delete s.contacts[oldId]
      return s
    })

    update({ user, device, rootDocumentId, shareId })

    navigate("/")
  }

  return invitationCodeFromUrl ?
      // Take invitation code from URL & confirm
      <InvitationForm
        heading="Join a team"
        error={error}
        invitationCode={invitationCodeFromUrl}
        readOnly={true}
        onSubmit={async () => joinWithCode(invitationCodeFromUrl)}
      /> // Show input for entering invitation code
    : <InvitationForm
        heading="Join a team"
        error={error}
        onSubmit={async ({ invitationCode }) => joinWithCode(invitationCode)}
      />
}
