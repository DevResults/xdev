import { useLocalState } from "hooks/useLocalState"

export const useSignOut = () => {
  const localState = useLocalState()

  return () => {
    // clear user, device, team from local storage
    localState.reset()

    // delete local data
    indexedDB.deleteDatabase("xdev")
    indexedDB.deleteDatabase("automerge")
  }
}
