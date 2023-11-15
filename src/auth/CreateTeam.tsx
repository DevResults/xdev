import * as Auth from "@localfirst/auth"
import { useState } from "react"
import { useSelector } from "react-redux"
import { selectDevice } from "../store"
import { SetupCallback } from "./FirstUseSetup"
import { assertIsDefined } from "./assertIsDefined"

export const CreateTeam = ({ userName, onSetup }: Props) => {
  const device = useSelector(selectDevice)
  assertIsDefined(device, "Should have a device at this point")

  const [teamName, setTeamName] = useState<string>("")

  const createTeam = () => {
    if (!teamName) return
    const user = Auth.createUser(userName)
    const team = Auth.createTeam(teamName, { user, device })
    console.log("created team", team)
    onSetup(user, team)
  }

  return (
    <div>
      <p>Enter a name for your team:</p>
      <input
        type="text"
        value={teamName}
        onChange={e => setTeamName(e.target.value)}
      />
      <button disabled={teamName.length === 0} onClick={createTeam}>
        Create team
      </button>
    </div>
  )
}

type Props = {
  userName: string
  onSetup: SetupCallback
}
