import { type UnixTimestamp } from "@localfirst/auth"
import { getShareId } from "@localfirst/auth-provider-automerge-repo"
import { useRef, useState, type MutableRefObject } from "react"
import { useAuth } from "../hooks/useAuth"
import { DAY, HOUR, MINUTE, SECOND, WEEK } from "../util/constants"
import { Button } from "./Button"
import { CopyCode } from "./CopyCode"
import { Dialog } from "./Dialog"
import { TeamMembers } from "./TeamMembers"

export const TeamAdmin = () => {
  const [isOpen, setIsOpen] = useState(false)
  const onCancel = () => {
    setIsOpen(false)
  }

  const { team } = useAuth()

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
        title={`Manage team: ${team.teamName}`}
        onClose={onCancel}
        children={
          <div className="flex flex-col space-y-4">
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
