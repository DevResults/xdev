import { useState } from "react"
import { useAuth } from "../hooks/useAuth"
import { Button } from "./Button"
import { Dialog } from "./Dialog"
import { TeamMembers } from "./TeamMembers"
import { Invite } from "./Invite"

export const TeamAdmin = () => {
  const [isOpen, setIsOpen] = useState(false)
  const authState = useAuth()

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
        title={`Manage team: ${authState?.team?.teamName}`}
        onClose={onCancel}
        children={
          <div className="flex flex-col space-y-4">
            <Invite />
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
