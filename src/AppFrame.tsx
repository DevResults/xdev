import * as React from "react"

interface AppFrameProps {
  onLogout: () => void
  children: React.ReactNode
  consolidate: boolean
  onConsolidate: () => void
}

export const AppFrame = ({
  children,
  onLogout,
  consolidate,
  onConsolidate,
}: AppFrameProps) => {
  return (
    <div className="flex flex-col">
      <div className="flex flex-row self-end">
        <button type="button" onClick={onConsolidate} className="mb-2 mr-2">
          {consolidate ? "View My Dones" : "View Weekly"}
        </button>
        <button type="button" onClick={onLogout} className="self-end mb-2">
          Log out
        </button>
      </div>
      {children}
    </div>
  )
}
