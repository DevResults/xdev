import * as React from "react"
import { Avatar } from "./Avatar"
import { Button } from "./Button"
import { Toolbar } from "./Toolbar"
import { WeeklyHeading } from "./WeeklyHeading"

interface AppFrameProps {
  onLogout: () => void
  children: React.ReactNode
  consolidate: boolean
  onConsolidate: () => void
  week: any // This is been passed only because of Toolbar
  setWeek: any
  userId: string
}

export const AppFrame = ({
  children,
  onLogout,
  consolidate,
  onConsolidate,
  week,
  setWeek,
  userId,
}: AppFrameProps) => {
  return (
    <div className="flex flex-col">
      <div className="flex flex-row self-end">
        <Button onClick={onConsolidate} className="mb-2 mr-2">
          {consolidate ? "View My Dones" : "View Weekly"}
        </Button>
        <Avatar userId={userId} className="mr-2 h-10 w-10" />
        <Button onClick={onLogout} className="self-end mb-2">
          Log out
        </Button>
      </div>
      <Toolbar {...{ week, setWeek }} />
      <div>
        {consolidate ? (
          <WeeklyHeading {...{ endOfWeek: week.endOfWeek }} />
        ) : (
          ""
        )}
      </div>
      {children}
    </div>
  )
}
