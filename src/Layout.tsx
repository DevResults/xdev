import { Nav } from "./Nav"
import { Avatar } from "./components/Avatar"
import { DoneGenerator } from "./components/DoneGenerator"
import { DoneImporter } from "./components/DoneImporter"
import { InviteDevice } from "./components/InviteDevice"
import Menu from "./components/Menu"
import { TeamAdmin } from "./components/TeamAdmin"
import { WeekNav } from "./components/WeekNav"
import { useLocalState } from "./hooks/useLocalState"
import { useTeam } from "./hooks/useTeam"
import { Loading } from "./pages/Loading"

export const Layout = ({ children }: Props) => {
  const { signOut } = useLocalState()

  const { self } = useTeam()

  if (self === undefined) return <Loading />

  return (
    <div className="p-2 h-screen flex flex-col w-full">
      <div className="flex flex-row gap-2 w-full border-b mb-6">
        {/* navigation */}
        <div className="flex flex-grow mt-2 -mb-px ">
          <Nav />
        </div>
        <div>
          <Menu
            button={<Avatar userId={self.userId} />}
            buttonStyles="rounded-full"
            header={
              <>
                <p className="text-sm">Signed in as</p>
                <p className="truncate text-sm font-extrabold text-black">
                  {self.fullName}
                </p>
              </>
            }
            items={[
              <DoneImporter />,
              <DoneGenerator />,
              <TeamAdmin />,
              <InviteDevice />,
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
