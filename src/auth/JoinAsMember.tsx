import type { SetupCallback } from "./FirstUseSetup"

export const JoinAsMember = ({ userName, onSetup }: Props) => {
  // TODO: Remove these console logs when the flow is implemented
  console.log("JoinAsDevice component")
  console.log(userName)
  console.log(onSetup)

  return (
    <div>
      <p>Enter your invitation code:</p>
      <input type="text" />
      <button>Join</button>
    </div>
  )
}

type Props = {
  userName: string
  onSetup: SetupCallback
}
