import { useSelector, useDispatch } from "react-redux"
import cx from "classnames"
import { NavLink } from "react-router-dom"

import { Avatar } from "./Avatar.js"
import { Button } from "./Button.js"
import { DoneImporter } from "./DoneImporter.js"
import { Toolbar } from "./Toolbar.js"
import { LocalState } from "./types.js"
import { logout } from "./store/reducer.js"
import { selectUserId } from "./store/selectors.js"

const shared = "whitespace-nowrap py-2 px-1 border-b-2 text-xs mr-4 uppercase"
const active = "border-black font-extrabold text-black"
const inactive =
  "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"

const getClassName = ({ isActive }: { isActive: boolean }) =>
  cx([shared, isActive ? active : inactive])

const navs = [
  { to: "/", label: "Me" },
  { to: "/dones/weekly", label: "Team" },
]

export const AppFrame = ({ children, week, setWeek }: AppFrameProps) => {
  const userId = useSelector(selectUserId)
  const dispatch = useDispatch()

  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-row gap-2 w-full border-b mb-6">
        {/* navigation */}
        <div className="flex flex-grow mt-2 -mb-px space-x-8">
          {navs.map(({ to, label }) => (
            <NavLink key={to} to={to} className={getClassName}>
              {label}
            </NavLink>
          ))}
        </div>
        {/* user tools */}
        <div>
          <Avatar userId={userId!} className="mr-2 h-10 w-10" />
          <Button
            onClick={() => dispatch(logout())}
            size="xs"
            className="self-end"
          >
            Log out
          </Button>
        </div>
      </div>

      {/* week navigation */}
      <Toolbar {...{ week, setWeek }} />
      {children}
      <DoneImporter />
    </div>
  )
}

interface AppFrameProps {
  children: React.ReactNode
  week: any // This is been passed only because of Toolbar
  setWeek: any
}
