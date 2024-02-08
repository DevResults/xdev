import { NavLink } from "react-router-dom"
import { DonesNav } from "./DonesNav"
import { Avatar } from "./components/Avatar"
import { WeekNav } from "./components/WeekNav"
import { useTeam } from "./hooks/useTeam"
import { Loading } from "./pages/Loading"

export const Layout = ({ children }: Props) => {
  const { self, signOut } = useTeam()

  if (self === undefined) return <Loading />

  return (
    <div className="h-screen flex flex-row">
      <div className="Sidebar bg-gray-100 w-72 h-full flex flex-col">
        <div className="flex flex-row gap-2 items-center px-4 py-2 h-12 border-b">
          <Avatar size="sm" userId={self.userId} />
          <p className="truncate text-sm font-extrabold text-black">
            {self.fullName}
          </p>
        </div>
        <div className="flex-grow p-4">
          <NavLink to="/dones">Dones</NavLink>
        </div>
        <div className="p-4">
          <NavLink to="/team">Team</NavLink>
          <button onClick={signOut}>Sign out</button>
        </div>
      </div>

      {/* Page */}
      <div className="flex flex-col w-full">{children}</div>
    </div>
  )
}

type Props = {
  children: React.ReactNode
}
