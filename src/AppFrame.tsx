import cx from "classnames"
import { useDispatch, useSelector } from "react-redux"
import { NavLink } from "react-router-dom"

import {
  Avatar,
  Button,
  DoneGenerator,
  DoneImporter,
  ShareableLink,
  WeekNav,
} from "./components"
import { useSelectedWeek } from "./hooks/useSelectedWeek"
import { actions, selectUserId } from "./store"

const { logout } = actions

const shared = "whitespace-nowrap py-2 px-1 border-b-2 text-xs mr-4 uppercase"
const active = "border-black font-extrabold text-black"
const inactive =
  "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"

const getClassName = ({ isActive }: { isActive: boolean }) =>
  cx([shared, isActive ? active : inactive])

export const AppFrame = ({ children }: Props) => {
  const userId = useSelector(selectUserId)
  const start = useSelectedWeek().start.toString()
  const dispatch = useDispatch()

  const navs = [
    { to: `/dones/me/${start}`, label: "Me" },
    { to: `/dones/team/${start}`, label: "Team" },
  ]

  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-row gap-2 w-full border-b mb-6">
        {/* navigation */}
        <div className="flex flex-grow mt-2 -mb-px ">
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
            tag="a"
            href="/"
            onClick={() => dispatch(logout())}
            size="xs"
            className="self-end"
          >
            Log out
          </Button>
        </div>
      </div>

      {/* week navigation */}
      <WeekNav />
      {children}
      <div className="flex gap-2 mt-2">
        <DoneImporter />
        <DoneGenerator />
        <ShareableLink />
      </div>
    </div>
  )
}

type Props = {
  children: React.ReactNode
}
