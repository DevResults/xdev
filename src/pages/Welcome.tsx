import cx from "classnames"
import { useState } from "react"
import { useDispatch } from "react-redux"

import { Button } from "../components"
import { actions } from "../store"

const { login } = actions

export function Welcome() {
  const dispatch = useDispatch()
  const [userName, setUserName] = useState("")
  const [deviceName, setDeviceName] = useState("")

  /** Create a new user and device for use with @localfirst/auth  */
  const createDevice = () => {
    console.log(`Creating user: ${userName}:${deviceName}`)
    // TODO: create user and device and store them in a non-serialized state, but put the strings in the serialized state to move on with app flow?

    dispatch(login({ deviceId: deviceName, userId: userName }))
  }

  return (
    <div className="flex flex-col w-full justify-center items-center pb-24 ">
      <div>
        <img src="/icon-128x128.png" className="w-24" />
      </div>
      <h1 className="text-xl font-extrabold p-3">Welcome to XDev</h1>
      <form
        className={cx([
          "flex flex-col space-y-4 border rounded-md p-6 m-6",
          "w-full",
          "sm:w-[30em]",
        ])}
        onSubmit={createDevice}
      >
        <div className={cx(["flex w-full ", "flex-col space-y-2"])}>
          <div className="flex flex-col w-full">
            <label className="text-sm font-bold">Name:</label>
            <input
              value={userName}
              onChange={e => setUserName(e.target?.value)}
              autoFocus={true}
              type="text"
              className={cx([
                "border flex-grow py-1 px-3 rounded-md font-mono",
                "text-xs",
                "sm:text-sm",
              ])}
              placeholder="e.g. 'Bill' or 'Billy' or 'Mac' or 'Buddy'"
            />
          </div>
          <div className="flex flex-col w-full">
            <label className="text-sm font-bold">Device name:</label>
            <input
              value={deviceName}
              onChange={e => setDeviceName(e.target?.value)}
              autoFocus={true}
              type="text"
              className={cx([
                "border flex-grow py-1 px-3 rounded-md font-mono",
                "text-xs",
                "sm:text-sm",
              ])}
              placeholder="e.g. 'Laptop' or 'Phone'"
            />
          </div>

          <Button
            type="submit"
            size="xs"
            color="primary"
            className="justify-center"
            disabled={!userName || !deviceName}
          >
            Continue
          </Button>
        </div>
      </form>
    </div>
  )
}
