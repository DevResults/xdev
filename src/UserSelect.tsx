import { useSelector, useDispatch } from "react-redux"
import { login } from "./store/reducer.js"

import { LocalState } from "./types.js"
import { USERS } from "./users"

export const UserSelect = () => {
  const userId = useSelector((state: LocalState) => state.userId)
  const dispatch = useDispatch()

  function valueChanged(e: React.ChangeEvent<HTMLSelectElement>) {
    const userId = e.target.value
    dispatch(login({ userId }))
  }

  return (
    <div className="block m-auto w-52 p-6 bg-white border border-gray-200 rounded-lg shadow">
      <select value={userId} onChange={valueChanged}>
        <option value="">Sign in...</option>
        {USERS.map(({ userId, firstName, lastName }) => (
          <option key={userId} value={userId}>
            {firstName} {lastName}
          </option>
        ))}
      </select>
    </div>
  )
}
