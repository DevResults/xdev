import cx from "classnames"
import * as React from "react"
import { NavLink } from "react-router-dom"
import { Avatar } from "./Avatar"
import { Button } from "./Button"
import { DoneImporter } from "./DoneImporter"
import { Toolbar } from "./Toolbar"
import { WeeklyHeading } from "./WeeklyHeading"

interface AppFrameProps {
  onLogout: () => void
  children: React.ReactNode
  week: any // This is been passed only because of Toolbar
  setWeek: any
  userId: string
}

const navLinkClassName = "text-primary-600 hover:text-primary-700 px-2 mr-2"
const activeNavLinkClassName = "underline"

const getClassName = ({ isActive }: { isActive: boolean }) =>
  isActive ? cx(activeNavLinkClassName, navLinkClassName) : navLinkClassName

export const AppFrame = ({
  children,
  onLogout,
  week,
  setWeek,
  userId,
}: AppFrameProps) => {
  return (
    <div className="flex flex-col">
      <div className="flex flex-row self-end">
        <NavLink to="/" className={getClassName}>
          My Dones
        </NavLink>
        <NavLink
          to="/dones/weekly"
          className={({ isActive }) =>
            isActive
              ? cx(activeNavLinkClassName, navLinkClassName)
              : navLinkClassName
          }
        >
          Weekly Dones
        </NavLink>
        <Avatar userId={userId} className="mr-2 h-10 w-10" />
        <Button onClick={onLogout} className="self-end mb-2">
          Log out
        </Button>
      </div>
      <Toolbar {...{ week, setWeek }} />
      {children}
      <DoneImporter />
    </div>
  )
}
