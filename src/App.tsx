import { useSelector } from "react-redux"

import { AppRoutes } from "./AppRoutes"
import { selectUserId } from "./store/selectors"
import { UserSelect } from "./components/UserSelect"

export function App() {
  const userId = useSelector(selectUserId)

  return (
    <div className="p-2 h-screen flex">
      {userId ? <AppRoutes /> : <UserSelect />}
    </div>
  )
}
