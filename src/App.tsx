import { DocumentId } from "automerge-repo"
import { useState } from "react"
import { AppFrame } from "./AppFrame"
import { useLocalState } from "./hooks/useLocalState"

import { MyDones } from "./MyDones.js"
import { UserSelect } from "./UserSelect.js"
import { WeeklyDones } from "./WeeklyDones"

export function App({ rootId }: { rootId: DocumentId }) {
  const [consolidate, setConsolidate] = useState(false)
  const [localState, setLocalState] = useLocalState()
  const { userId } = localState

  const onLogin = (newValue: string) => {
    setLocalState(state => ({ ...state, userId: newValue }))
  }
  const onLogout = () => {
    setLocalState(state => ({ ...state, userId: undefined }))
  }
  const onConsolidate = () => {
    setConsolidate(!consolidate)
  }

  return (
    <div className="p-4 bg-primary-50 h-screen flex">
      {userId ? (
        <AppFrame {...{ onLogout, consolidate, onConsolidate }}>
          {consolidate ? <WeeklyDones /> : <MyDones />}
        </AppFrame>
      ) : (
        <div className="block m-auto w-52 p-6 bg-white border border-gray-200 rounded-lg shadow">
          <UserSelect value={userId ?? ""} onChange={onLogin} />
        </div>
      )}
    </div>
  )
}
