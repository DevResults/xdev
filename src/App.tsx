import { useLocalState } from "./hooks/useLocalState"

import { AppRoutes } from "./AppRoutes.js"
import { UserSelect } from "./UserSelect.js"

export function App() {
  const [localState, setLocalState] = useLocalState()
  const { userId } = localState

  const onLogin = (newValue: string) => {
    setLocalState(state => ({ ...state, userId: newValue }))
  }
  const onLogout = () => {
    setLocalState(state => ({ ...state, userId: undefined }))
  }

  return (
    <div className="p-2 h-screen flex">
      {userId ? (
        <AppRoutes {...{ onLogout, userId }} />
      ) : (
        <UserSelect value={userId ?? ""} onChange={onLogin} />
      )}
    </div>
  )
}
