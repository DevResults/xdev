import { Nav } from "./Nav"
import { Avatar } from "./components/Avatar"
import { DoneGenerator } from "./components/DoneGenerator"
import { DoneImporter } from "./components/DoneImporter"
import Menu from "./components/Menu"
import { ShareableLink } from "./components/ShareableLink"
import { TeamAdmin } from "./components/TeamAdmin"
import { WeekNav } from "./components/WeekNav"
import { useAuth } from "./hooks/useAuth"
import { useLocalState } from "./hooks/useLocalState"
import { useRootDocument } from "./hooks/useRootDocument"
import { Loading } from "./pages/Loading"

export const Layout = ({ children }: Props) => {
  const { signOut } = useLocalState()
  const [state] = useRootDocument()
  const { user } = useAuth()
  const { userName } = user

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
              <button onClick={() => signOut()}>Sign out</button>,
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
