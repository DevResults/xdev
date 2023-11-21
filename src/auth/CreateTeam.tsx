import * as Auth from "@localfirst/auth"
import cx from "classnames"
import { useState } from "react"
import { useSelector } from "react-redux"
import { selectDevice } from "../store"
import { SetupCallback } from "./FirstUseSetup"
import { assert } from "./assert"
import { Button } from "../components"

export const CreateTeam = ({ userName, onSetup }: Props) => {
  const device = useSelector(selectDevice)
  assert(device, "Should have a device at this point")

  const [teamName, setTeamName] = useState<string>("")

  const createTeam = () => {
    if (!teamName || teamName.length === 0) return
    const user = Auth.createUser(userName)
    const team = Auth.createTeam(teamName, { user, device })
    console.log("created team", team)
    onSetup(user, team)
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
        <label htmlFor="userName">Enter a name for your team:</label>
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
