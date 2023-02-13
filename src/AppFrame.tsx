import { useDispatch, useSelector } from "react-redux"

import {
  Avatar,
  // Button,
  DoneGenerator,
  DoneImporter,
  ShareableLink,
  WeekNav,
} from "./components"
import Menu from "./components/Menu"
import { getUser } from "./util/getUser"
import { Nav } from "./Nav"
import { actions, selectUserId } from "./store"

const { logout } = actions

export const AppFrame = ({ children }: Props) => {
  const userId = useSelector(selectUserId)
  if (userId === undefined) return null

  const { firstName, lastName } = getUser(userId)
  const dispatch = useDispatch()
  return (
    <div className="flex flex-col w-full">
      <div className="flex flex-row gap-2 w-full border-b mb-6">
        {/* navigation */}
        <div className="flex flex-grow mt-2 -mb-px ">
          <Nav />
        </div>
        <div>
          <Menu
            button={
              <div className="flex items-center space-x-1 text-sm font-extrabold">
                <Avatar userId={userId} className="mr-2 h-10 w-10" />
                <span>{firstName}</span>
              </div>
            }
            header={
              <>
                <p className="text-sm">Signed in as</p>
                <p className="truncate text-sm font-extrabold text-black">
                  {firstName} {lastName}
                </p>
              </>
            }
            items={[
              <DoneImporter />,
              <DoneGenerator />,
              <ShareableLink />,
              <button onClick={() => dispatch(logout())}>Sign out</button>,
            ]}
          />
        </div>
        {/* user tools */}
        {/* <div>
          <Avatar userId={userId} className="mr-2 h-10 w-10" />
          <Button
            tag="a"
            href="/"
            onClick={() => dispatch(logout())}
            size="xs"
            className="self-end"
          >
            Log out
          </Button>
        </div> */}
      </div>

      {/* week navigation */}
      <WeekNav />
      {children}
      <DoneGenerator className="Button Button--default" />
    </div>
  )
}

type Props = {
  children: React.ReactNode
}
