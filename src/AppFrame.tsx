import * as React from "react"
import { Avatar } from "./Avatar"
import { Button } from "./Button"
import { DoneImporter } from "./DoneImporter"
import { Toolbar } from "./Toolbar"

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
    <div className="flex flex-col w-full">
      {/* user tools */}
      <div className="flex flex-row self-end gap-2 my-2 absolute">
        <Button onClick={onConsolidate}>
          {consolidate ? "View My Dones" : "View Weekly"}
        </Button>
        <Button onClick={onLogout}>Log out</Button>
        <Avatar userId={userId} className="h-10 w-10" />
      </div>

      {/* week navigation */}
      <Toolbar {...{ week, setWeek }} />
      {children}
      <DoneImporter />
    </div>
  )
}
