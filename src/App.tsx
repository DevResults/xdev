import { useSelector } from "react-redux"

import { AppRoutes } from "./AppRoutes"
import { UserSelect } from "./components"
import { selectUserId } from "./store"

export function App() {
  const userId = useSelector(selectUserId)

  return (
    <div className="p-2 h-screen flex">
      {userId ? <RouterProvider router={router} /> : <UserSelect />}
    </div>
  )
}
