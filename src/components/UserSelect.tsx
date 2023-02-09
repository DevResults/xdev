import type { ChangeEvent } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

import { actions, selectUserId } from "../store"
import { USERS } from "../users"

const { login } = actions

export const UserSelect = () => {
  const userId = useSelector(selectUserId)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const onLogin = (event: ChangeEvent<HTMLSelectElement>) => {
    dispatch(login({ userId: event.target.value }))
    navigate("/")
  }

  return (
    <div className="block m-auto w-52 p-6 bg-white border border-gray-200 rounded-lg shadow">
      <select value={userId} onChange={onLogin}>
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
