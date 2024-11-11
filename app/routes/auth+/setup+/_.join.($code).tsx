// false positive on repo.find
/* eslint-disable unicorn/no-array-callback-reference */

// unexplained false positives - eslint thinks `Auth.createUser()` returns `any`
/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import type { AnyDocumentId, Repo } from "@automerge/automerge-repo"
import { eventPromise } from "@herbcaudill/eventemitter42"
import * as Auth from "@localfirst/auth"
import { createUser } from "@localfirst/auth"
import { type AuthErrorType } from "@localfirst/auth-provider-automerge-repo"
import { useNavigate, useParams } from "@remix-run/react"
import { createDevice, type UserInfo } from "context/createDevice"
import { getRootDocumentIdFromTeam } from "context/getRootDocumentIdFromTeam"
import { initializeAuthRepo } from "context/initializeAuthRepo"
import { parseInvitationCode } from "context/parseInvitationCode"
import { type Mutable } from "effect/Types"
import { useLocalState } from "hooks/useLocalState"
import { withTimeout } from "lib/withTimeout"
import { useState } from "react"
import { type Contact } from "schema/Contact"
import { type SharedState } from "types/types"
import { InvitationForm } from "ui/InvitationForm"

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
    const rootDoc = await load<SharedState>(repo, rootDocumentId)
    const contactDocs = await load<Contact>(repo, rootDoc.contacts)
    const ourContactDoc = contactDocs.find(doc => doc?.invitationId === invitationId)

    if (!ourContactDoc)
      throw new Error(`Didn't find a contact doc containing our invitation ID ${invitationId}`)

    // Update the contact document with our new user ID
    const ourContactDocHandle = repo.find<Contact>(ourContactDoc.documentId)
    ourContactDocHandle.change((s: Mutable<Contact>) => {
      s.id = user.userId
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

export async function load<T>(repo: Repo, ids: AnyDocumentId[]): Promise<T[]>
export async function load<T>(repo: Repo, id: AnyDocumentId): Promise<T>
/** Awaitable utility for getting documents from an Automerge Repo instance. */
export async function load<T>(repo: Repo, arg: AnyDocumentId | AnyDocumentId[]): Promise<T | T[]> {
  if (Array.isArray(arg)) {
    const ids = arg
    return Promise.all(ids.map(async id => load(repo, id))) as Promise<T[]>
  }

  const id = arg
  const handle = repo.find<T>(id)
  await handle.whenReady()
  const doc = await handle.doc()
  if (!doc) throw new Error(`Didn't find the document ${id.toString()}`)
  return doc
}
