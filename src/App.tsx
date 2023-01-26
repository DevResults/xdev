import { DocumentId } from "automerge-repo"
import { CalendarWeek } from "./CalendarWeek"
import { useLocalStorageState } from "./hooks/useLocalStorageState"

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
      <CalendarWeek
        dones={[
          {
            id: "1" as DocumentId,
            content: "First thing - day 1",
            date: "2023-01-23",
            userId: "fred" as DocumentId,
          },
          {
            id: "2" as DocumentId,
            content: "Second thing - day 1",
            date: "2023-01-23",
            userId: "fred" as DocumentId,
          },
          {
            id: "3" as DocumentId,
            content: "First thing - day 2",
            date: "2023-01-24",
            userId: "fred" as DocumentId,
          },
          {
            id: "4" as DocumentId,
            content: "Second thing - day 2",
            date: "2023-01-24",
            userId: "fred" as DocumentId,
          },
          {
            id: "5" as DocumentId,
            content: "First thing - day 3",
            date: "2023-01-25",
            userId: "fred" as DocumentId,
          },
          {
            id: "6" as DocumentId,
            content: "Second thing - day 3",
            date: "2023-01-25",
            userId: "fred" as DocumentId,
          },
        ]}
      />
    </>
  )
}
