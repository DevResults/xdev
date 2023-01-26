import * as React from "react"

interface AppFrameProps {
  onLogout: () => void
  children: React.ReactNode
}

export const AppFrame = ({ children, onLogout }: AppFrameProps) => {
  return (
    <div className="flex flex-col">
      <button type="button" onClick={onLogout} className="self-end mb-2">
        Log out
      </button>
      {children}
    </div>
  )
}
