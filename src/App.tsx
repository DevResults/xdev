import { useSelector } from "react-redux"

import { AppRoutes } from "./AppRoutes.js"
import { selectUserId } from "./store/selectors.js"
import { UserSelect } from "./components/UserSelect.js"

export function App() {
  const userId = useSelector(selectUserId)

  return (
    <div className="p-2 h-screen flex">
      {userId ? <AppRoutes /> : <UserSelect />}
    </div>
  )
}
