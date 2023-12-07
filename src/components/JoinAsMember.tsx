import * as Auth from "@localfirst/auth"
import type { ShareId } from "@localfirst/auth-provider-automerge-repo"
import cx from "classnames"
import { useState } from "react"
import { createRepoWithAuth } from "../util/createRepoWithAuth"
import { eventPromise } from "../util/eventPromise"
import { Button } from "./Button"
import type { SetupCallback } from "./FirstUseSetup"
import { useLoaderData } from "react-router-dom"

export const JoinAsMember = ({ userName, onSetup }: Props) => {
  const [invitationCode, setInvitationCode] = useState<string>("")

  const joinTeam = async () => {
    // TODO: validate invitation code format

    const user = Auth.createUser(userName) as Auth.UserWithSecrets
    const device = Auth.createDevice(user.userId, "device")
    const { auth, repo } = await createRepoWithAuth(user, device)
    const [teamId, invitationSeed] = invitationCode.split("_")
    const shareId = teamId as ShareId
    await auth.addInvitation({ shareId, invitationSeed })
    await eventPromise(auth, "connected")
    const team = auth.getTeam(shareId)
    onSetup({ device, user, team, auth, repo })
  }

  return (
    <form
      className={cx([
        "flex flex-col space-y-4 border rounded-md p-6 m-6",
        "w-full",
        "sm:w-[25em]",
      ])}
      onSubmit={async e => {
        e.preventDefault()
        await joinTeam()
      }}
    >
      <p className="text-center">
        <label htmlFor="invitationCode">Enter your invitation code:</label>
      </p>

      <div
        className={cx([
          "flex w-full ",
          "flex-col space-y-2",
          "sm:flex-row sm:space-x-2",
        ])}
      >
        <input
          id="invitationCode"
          name="invitationCode"
          type="text"
          autoFocus={true}
          value={invitationCode}
          onChange={e => setInvitationCode(e.target.value)}
          className={cx([
            "border py-1 px-3 flex-grow rounded-md font-bold",
            "text-sm",
            "sm:text-base",
          ])}
          placeholder=""
        />
        <Button
          type="button"
          size="sm"
          color="primary"
          className="justify-center"
          onClick={joinTeam}
        >
          Join team
        </Button>
      </div>
    </form>
  )
}

type Props = {
  userName: string
  onSetup: SetupCallback
}
