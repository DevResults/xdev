import { DocumentId } from "automerge-repo"
import { useDocument, useRepo } from "automerge-repo-react-hooks"
import { useRef } from "react"
import { CalendarWeek } from "./CalendarWeek"
import { useLocalStorageState } from "./hooks/useLocalStorageState"

import {
  ExtendedArray,
  Filter,
  LocalState,
  SharedState,
  TodoData,
} from "./types.js"
import { UserSelect } from "./UserSelect.js"

export function App(props: { rootId: DocumentId }) {
  const newTodoInput = useRef<HTMLInputElement>(null)
  const [localState, setLocalState] = useLocalStorageState<LocalState>(
    "localState",
    {
      filter: Filter.all,
      userId: null,
    }
  )
  const { filter, userId } = localState

  const repo = useRepo()

  const { rootId: documentId } = props

  const [state, changeState] = useDocument<SharedState>(documentId)

  const destroy = (id: DocumentId) => {
    changeState(s => {
      const todos = s.todos as ExtendedArray<DocumentId>
      const index = todos.findIndex(_ => _ === id)
      todos.deleteAt(index)
    })
  }

  const getFilteredTodos = async (filter: Filter) => {
    if (!state) return []
    return state.todos.filter(async id => {
      if (filter === Filter.all) return true
      const todo = await repo.find<TodoData>(id).value()
      if (filter === Filter.completed) return todo.completed
      if (filter === Filter.incomplete) return !todo.completed
      return false
    })
  }

  const destroyCompleted = async () => {
    if (!state) return
    for (const id of await getFilteredTodos(Filter.completed)) {
      const todo = await repo.find<TodoData>(id).value()
      if (todo.completed) destroy(id)
    }
  }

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
