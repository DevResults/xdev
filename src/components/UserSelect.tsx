import { useDispatch, useSelector } from "react-redux"

import { actions } from "../store/reducer.js"
import { USERS } from "../users.js"
import { selectUserId } from "../store/selectors.js"

const { login } = actions

export const UserSelect = () => {
  const userId = useSelector(selectUserId)
  const dispatch = useDispatch()

  return (
    <div className="block m-auto w-52 p-6 bg-white border border-gray-200 rounded-lg shadow">
      <select
        value={userId}
        onChange={e => {
          dispatch(login({ userId: e.target.value }))
        }}
      >
        {/* null value/prompt */}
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
