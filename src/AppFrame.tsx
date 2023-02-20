import { useDispatch, useSelector } from "react-redux"

import {
  Avatar,
  Button,
  DoneGenerator,
  DoneImporter,
  ShareableLink,
  WeekNav,
} from "./components"
import { Nav } from "./Nav"
import { useSelectedWeek } from "./hooks/useSelectedWeek"
import { actions, selectUserId } from "./store"

const { logout } = actions

export const AppFrame = ({ children }: Props) => {
  const userId = useSelector(selectUserId)
  const dispatch = useDispatch()

  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-row gap-2 w-full border-b mb-6">
        {/* navigation */}
        <div className="flex flex-grow mt-2 -mb-px ">
          <Nav />
        </div>
        {/* user tools */}
        <div>
          <Avatar userId={userId!} className="mr-2 h-10 w-10" />
          <Button
            tag="a"
            href="/"
            onClick={() => dispatch(logout())}
            size="xs"
            className="self-end"
          >
            Log out
          </Button>
        </div>
      </div>

      {/* week navigation */}
      <WeekNav />
      {children}
      <div className="flex gap-2 mt-2">
        <DoneImporter />
        <DoneGenerator />
        <ShareableLink />
      </div>
    </div>
  )
}

type Props = {
  children: React.ReactNode
}
