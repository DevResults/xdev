import { useLocalStorage } from "@uidotdev/usehooks"
import { type LocalState } from "../types"

export const useLocalState = () => {
  const initialState: LocalState = {}
  const [state, setState] = useLocalStorage("xdev-localstate", initialState)

  const { userName, user, device, shareId, rootDocumentId } = state
  const updateLocalState = (s: Partial<LocalState>) =>
    setState({ ...state, ...s })
  const signOut = () => setState(initialState)

  return {
    userName,
    user,
    device,
    shareId,
    rootDocumentId,
    updateLocalState,
    signOut,
  }
}
