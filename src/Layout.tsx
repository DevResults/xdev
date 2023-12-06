import { useDispatch, useSelector } from "react-redux"
import { Nav } from "./Nav"
import { Avatar } from "./components/Avatar"
import { DoneGenerator } from "./components/DoneGenerator"
import { DoneImporter } from "./components/DoneImporter"
import Menu from "./components/Menu"
import { ShareableLink } from "./components/ShareableLink"
import { TeamAdmin } from "./components/TeamAdmin"
import { WeekNav } from "./components/WeekNav"
import { useRootDocument } from "./hooks/useRootDocument"
import { Loading } from "./pages/Loading"
import { actions } from "./store/reducer"
import { selectUserName } from "./store/selectors"

const { logout } = actions

export const Layout = ({ children }: Props) => {
  const [state] = useRootDocument()
  const userName = useSelector(selectUserName)
  const dispatch = useDispatch()

  if (!userName) return null
  if (state === undefined) return <Loading />

  const firstName = userName
  const lastName = ""

  return (
    <div className="p-2 h-screen flex flex-col w-full">
      <div className="flex flex-row gap-2 w-full border-b mb-6">
        {/* navigation */}
        <div className="flex flex-grow mt-2 -mb-px ">
          <Nav />
        </div>
        <div>
          <Menu
            button={<Avatar userId={userName} />}
            buttonStyles="rounded-full"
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
              <TeamAdmin />,
              <ShareableLink />,
              <button onClick={() => dispatch(logout())}>Sign out</button>,
            ]}
          />
        </div>
      </div>

      {/* week navigation */}
      <WeekNav />
      {children}
    </div>
  )
}

type Props = {
  children: React.ReactNode
}
