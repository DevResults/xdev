import { Listbox, Transition } from "@headlessui/react"
import cx from "classnames"
import { Fragment } from "react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"

import { actions } from "../store"
import { USERS } from "../users"

const { login } = actions

export function UserSelect() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const onLogin = (userId: string) => {
    dispatch(login({ userId }))
    navigate("/")
  }

  return (
    <Listbox onChange={onLogin}>
      {({ open }) => (
        <div className="relative mt-1 min-w-[15em]">
          <Listbox.Button
            autoFocus={true}
            className={cx([
              "relative w-full cursor-default rounded-md border border-gray-300 bg-white py-2 pl-3 pr-10 text-left shadow-sm",
              "focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 ",
              "sm:text-sm",
            ])}
          >
            <span className="ml-3 block truncate">Sign in...</span>
            <span className="pointer-events-none absolute inset-y-0 right-0 ml-3 text-lg text-gray-500 flex items-center pr-2">
              ▾
            </span>
          </Listbox.Button>

          <Transition
            show={open}
            as={Fragment}
            leave="transition ease-in duration-100"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options
              className={cx(
                "absolute z-10 mt-1 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ",
                "ring-1 ring-black ring-opacity-5 focus:outline-none",
                "max-h-[10em]",
                "sm:max-h-max"
              )}
            >
              {USERS.map(user => (
                <Listbox.Option
                  key={user.userId}
                  className={({ active }) =>
                    cx(
                      active ? "text-white bg-primary-600" : "",
                      "relative cursor-pointer select-none py-2 pl-3 pr-9"
                    )
                  }
                  value={user.userId}
                >
                  <div className="flex items-center">
                    <img
                      src={user.avatarUrl}
                      alt=""
                      className="h-6 w-6 flex-shrink-0 rounded-full"
                    />
                    <span className="font-normal ml-3 block truncate">
                      {user.firstName} {user.lastName}
                    </span>
                  </div>
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      )}
    </Listbox>
  )
}
