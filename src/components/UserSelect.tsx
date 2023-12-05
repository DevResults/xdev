// import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
// import { actions } from "../store"
import { USERS } from "../users"
import { Listbox } from "./Listbox"

// const { login } = actions

export function UserSelect() {
  // const dispatch = useDispatch()
  const navigate = useNavigate()

  const onLogin = () => {
    // userId: string) => {
    // dispatch(login({ userId }))
    navigate("/")
  }

  return (
    <Listbox
      onChange={onLogin}
      button={
        <>
          <span className="ml-3 block truncate">Sign in...</span>
          <span className="pointer-events-none absolute inset-y-0 right-0 ml-3 text-lg text-gray-500 flex items-center pr-2">
            ▾
          </span>
        </>
      }
      optionData={USERS}
      value={user => user.userId}
      renderOption={({ avatarUrl, firstName, lastName }) => (
        <div className="flex items-center">
          <img
            src={avatarUrl}
            alt="{firstName}"
            className="h-6 w-6 flex-shrink-0 rounded-full"
          />
          <span className="font-normal ml-3 block truncate">
            {firstName} {lastName}
          </span>
        </div>
      )}
    />
  )
}
