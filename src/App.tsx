import { DocumentId } from "automerge-repo"
import { useLocalStorageState } from "./hooks/useLocalStorageState"
import { MyDones } from "./MyDones.js"
import { LocalState } from "./types.js"
import { UserSelect } from "./UserSelect.js"

export function App(props: { rootId: DocumentId }) {
  const [localState, setLocalState] = useLocalStorageState<LocalState>(
    "localState",
    {}
  )
  const { userId } = localState

  const onLogin = (newValue: string) => {
    setLocalState(state => ({ ...state, userId: newValue }))
  }

  if (userId == null) {
    return <UserSelect value={userId ?? ""} onChange={onLogin} />
  }

  return (
    <>
      <MyDones />
    </>
  )
}
