import * as Auth from "@localfirst/auth"
import { useState } from "react"
import { JoinAsDevice } from "./JoinAsDevice"
import { CreateTeam } from "./CreateTeam"
import { JoinAsMember } from "./JoinAsMember"

export const FirstUseSetup = ({ userName, onSetup }: Props) => {
  const [state, setState] = useState<State>("INITIAL")

  if (state === "INITIAL") {
    return (
      <div>
        <button onClick={() => setState("JOIN_AS_MEMBER")}>
          💌 I have an invitation to join a team
        </button>
        <button onClick={() => setState("JOIN_AS_DEVICE")}>
          📱 I'm already on a team on another device
        </button>
        <p>OR</p>
        <button onClick={() => setState("CREATE_TEAM")}>
          🙋 I'm starting a new team
        </button>
      </div>
    )
  } else if (state === "JOIN_AS_MEMBER") {
    return <JoinAsMember userName={userName} onSetup={onSetup} />
  } else if (state === "JOIN_AS_DEVICE") {
    return <JoinAsDevice userName={userName} onSetup={onSetup} />
  } else if (state === "CREATE_TEAM") {
    return <CreateTeam userName={userName} onSetup={onSetup} />
  }
}

type Props = {
  userName: string
  onSetup: SetupCallback
}

export type State =
  | "INITIAL"
  | "JOIN_AS_MEMBER"
  | "JOIN_AS_DEVICE"
  | "CREATE_TEAM"

export type SetupCallback = (
  user: Auth.UserWithSecrets,
  team: Auth.Team
) => void
