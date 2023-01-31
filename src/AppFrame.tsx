import * as React from "react"
import { toast, ToastContainer } from "react-toastify"
import { Avatar } from "./Avatar"
import { Button } from "./Button"
import { DoneImporter } from "./DoneImporter"
import { Toolbar } from "./Toolbar"
import { ChronoUnit, LocalDate, LocalTime } from "@js-joda/core"
import { USERS } from "./users"
import { ReminderNotification } from "./types"
import "react-toastify/dist/ReactToastify.css"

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
  const notifications = USERS.find(u => u.userId == userId)?.notifications ?? []
  const localTimeNow = LocalTime.now()
  const [time, setTime] = React.useState(localTimeNow)

  const notify = ({ content }: ReminderNotification) =>
    toast(content, {
      position: toast.POSITION.TOP_RIGHT,
      type: toast.TYPE.INFO,
      autoClose: false,
    })

  React.useEffect(() => {
    const interval = setInterval(() => {
      setTime(LocalTime.now())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  React.useEffect(() => {
    const todayDate = LocalDate.now()
    const notificationInterval = setInterval(() => {
      for (let notification of notifications) {
        if (
          todayDate.dayOfWeek().equals(notification.dayOfWeek) &&
          time
            .truncatedTo(ChronoUnit.SECONDS)
            .equals(notification.when.truncatedTo(ChronoUnit.SECONDS))
        ) {
          notify(notification)
          stopNotifying()
        }
      }
    }, 1000)

    const stopNotifying = () => {
      clearInterval(notificationInterval)
    }
  }, [time])
  return (
    <>
      <ToastContainer />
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
    </>
  )
}
