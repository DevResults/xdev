import { useLocalState } from "hooks/useLocalState"

export const useSignOut = () => {
  const localState = useLocalState()

  return () => {
    // clear user, device, team from local storage
    localState.reset()

    // delete automerge-repo database
    indexedDB.deleteDatabase("localforage")
    indexedDB.deleteDatabase("automerge")
  }
}
