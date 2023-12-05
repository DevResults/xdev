import * as Auth from "@localfirst/auth"
import cx from "classnames"
import { useState } from "react"
import { Button } from "../components"
import type { SetupCallback } from "./FirstUseSetup"
import { createDevice } from "./createDevice"

export const CreateTeam = ({ userName, onSetup }: Props) => {
  const [teamName, setTeamName] = useState<string>("")

  const createTeam = () => {
    if (!teamName || teamName.length === 0) return

    const user = Auth.createUser(userName) as Auth.UserWithSecrets
    const device = createDevice(user)
    const team = Auth.createTeam(teamName, { user, device }) as Auth.Team
    onSetup(device, user, team)
  }

  return (
    <form
      className={cx([
        "flex flex-col space-y-4 border rounded-md p-6 m-6",
        "w-full",
        "sm:w-[25em]",
      ])}
      onSubmit={createTeam}
    >
      <p className="text-center">
        <label htmlFor="teamName">Enter a name for your team:</label>
      </p>

      <div
        className={cx([
          "flex w-full ",
          "flex-col space-y-2",
          "sm:flex-row sm:space-x-2",
        ])}
      >
        <input
          id="teamName"
          name="teamName"
          type="text"
          autoFocus={true}
          value={teamName}
          onChange={e => setTeamName(e.target.value)}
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
          onClick={createTeam}
        >
          Create team
        </Button>
      </div>
    </form>
  )
}

type Props = {
  userName: string
  onSetup: SetupCallback
}
