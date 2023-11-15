import { SetupCallback } from "./FirstUseSetup"

export const JoinAsMember = ({ userName, onSetup }: Props) => {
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
