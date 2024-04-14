import { useLocalState } from "hooks/useLocalState"
import { SignoutWarning } from "./ui/SignoutWarning"
import { SignoutConfirmation } from "./ui/SignoutConfirmation"

export default function SignOut() {
  const { shareId, signOut } = useLocalState()
  const [showWarning, setShowWarning] = useState(true)

  // hooks ↑

  const onConfirm = () => {
    setShowWarning(false)

    // remove our user & device info from local storage
    signOut()

    // nuke indexeddb
    indexedDB.deleteDatabase("xdev")
    indexedDB.deleteDatabase("automerge")
  }

  return showWarning ? <SignoutWarning onConfirm={onConfirm} /> : <SignoutConfirmation />
}
