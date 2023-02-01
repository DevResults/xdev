import { useDispatch, useSelector } from "react-redux"

import type { LocalState } from "./types"

import { login } from "./store/reducer.js"
import { USERS } from "./users.js"

export const UserSelect = () => {
  const userId = useSelector((state: LocalState) => state.userId)
  const dispatch = useDispatch()

  return (
    <div className="block m-auto w-52 p-6 bg-white border border-gray-200 rounded-lg shadow">
      <select
        value={userId}
        onChange={e => {
          dispatch(login({ userId: e.target.value }))
        }}
      >
        {/* null value */}
        <option value="">Sign in...</option>

        {/* users */}
        {USERS.map(({ userId, firstName, lastName }) => (
          <option key={userId} value={userId}>
            {firstName} {lastName}
          </option>
        ))}
      </select>
    </div>
  )
}
