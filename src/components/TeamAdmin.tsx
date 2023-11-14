import { useState } from "react"

import { Button } from "./Button"
import { Dialog } from "./Dialog"
import { useAuth } from "../hooks/useAuth"
import { TeamMembers } from "./TeamMembers"

export const TeamAdmin = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { authState } = useAuth()

  console.log("auth", authState)

  const onCancel = () => {
    setIsOpen(false)
  }

  return (
    <>
      <button
        onClick={() => {
          setIsOpen(true)
        }}
      >
        Manage team
      </button>
      <Dialog
        isOpen={isOpen}
        title="Manage Team"
        onClose={onCancel}
        children={
          <div className="flex flex-col space-y-4">
            <p>Team: {authState.team?.teamName}</p>
            <p>Members:</p>
            <TeamMembers />
          </div>
        }
        buttons={
          <>
            <Button onClick={onCancel} color="white">
              Done
            </Button>
          </>
        }
      />
    </>
  )
}
