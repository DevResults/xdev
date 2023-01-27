import * as React from "react"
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
}

export const AppFrame = ({
  children,
  onLogout,
  consolidate,
  onConsolidate,
  week,
  setWeek,
}: AppFrameProps) => {
  return (
    <div className="flex flex-col">
      <div className="flex flex-row self-end">
        <Button onClick={onConsolidate} className="mb-2 mr-2">
          {consolidate ? "View My Dones" : "View Weekly"}
        </Button>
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
