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
    <div className="p-4 bg-primary-50 h-screen flex">
      {userId ? (
        <AppRoutes {...{ onLogout, userId }} />
      ) : (
        <div className="block m-auto w-52 p-6 bg-white border border-gray-200 rounded-lg shadow">
          <UserSelect value={userId ?? ""} onChange={onLogin} />
        </div>
      )}
    </div>
  )
}
