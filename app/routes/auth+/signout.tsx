import { useLocalState } from "hooks/useLocalState"
import { useState } from "react"
import { Signout } from "./ui/Signout"

export default function SignOutPage() {
  const { signOut } = useLocalState()
  const [confirmed, setConfirmed] = useState(false)

  // hooks ↑

  const onConfirm = () => {
    setConfirmed(true)

    // remove our user & device info from local storage
    signOut()

    // nuke indexeddb
    indexedDB.deleteDatabase("xdev")
    indexedDB.deleteDatabase("automerge")
  }

  return <Signout confirmed={confirmed} onConfirm={onConfirm} />
}
