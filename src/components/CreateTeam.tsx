import * as Auth from "@localfirst/auth"
import cx from "classnames"
import { useState } from "react"
import { Button } from "./Button"
import { type SetupCallback } from "./FirstUseSetup"
import { createRepoWithAuth } from "../util/createRepoWithAuth"
import { addServerToTeam } from "../util/addServerToTeam"

export const CreateTeam = ({ userName, onSetup }: Props) => {
  const [teamName, setTeamName] = useState<string>("")

  const createTeam = async () => {
    if (!teamName || teamName.length === 0) return

    const user = Auth.createUser(userName) as Auth.UserWithSecrets
    const device = Auth.createDevice(user.userId, "device")
    const team = Auth.createTeam(teamName, { user, device }) as Auth.Team
    const { auth, repo } = await createRepoWithAuth(user, device)
    await addServerToTeam(team)
    await auth.addTeam(team)
    onSetup({ device, user, team, auth, repo })
  }

  return (
    <form
      className={cx([
        "flex flex-col space-y-4 border rounded-md p-6 m-6",
        "w-full",
        "sm:w-[25em]",
      ])}
      onSubmit={e => {
        e.preventDefault()
        createTeam()
      }}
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
