import { useSelector } from "react-redux"

import { AppRoutes } from "./AppRoutes"
import { UserSelect } from "./components"
import { SharedStateProvider } from "./hooks/useSharedStateContext"
import { selectUserId } from "./store"

export function App() {
  const userId = useSelector(selectUserId)

  return (
    <div className="p-2 h-screen flex">
      {userId ? (
        <SharedStateProvider>
          <AppRoutes />
        </SharedStateProvider>
      ) : (
        <UserSelect />
      )}
    </div>
  )
}
