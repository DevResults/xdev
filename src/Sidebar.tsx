import {
  CalendarIcon,
  ClockIcon,
  CheckBadgeIcon,
  LockClosedIcon,
  UserIcon,
  UsersIcon,
} from "@heroicons/react/24/outline"
import cx from "classnames"
import { NavLink } from "react-router-dom"
import { Avatar } from "./components/Avatar"
import { useTeam } from "./hooks/useTeam"
import { Loading } from "./pages/Loading"
import type { NavItem } from "./types"

export const Sidebar = () => {
  const { self } = useTeam()
  if (self === undefined) return <Loading />

  const navigation: NavItem[] = [
    { name: "Dones", to: "/dones", icon: CheckBadgeIcon },
    { name: "Hours", to: "/hours", icon: ClockIcon },
    { name: "Cadence", to: "/cadence", icon: CalendarIcon },
  ]

  const userNavigation: NavItem[] = [
    { name: "Team", to: "/team", icon: UsersIcon },
    { name: "Profile", to: "/profile", icon: UserIcon },
    { name: "Sign out", to: "/signout", icon: LockClosedIcon },
  ]

  return (
    <div className="flex flex-col overflow-y-auto bg-gray-50 gap-2 pb-2 h-full">
      {/* avatar & name */}
      <div className="flex flex-row items-center px-2 border-b h-12">
        <span className="w-11">
          <Avatar size="xs" userId={self.userId} className="mx-auto" />
        </span>
        <span className="truncate text-sm text-black">{self.fullName}</span>
      </div>

      {/* app navigation */}
      <div className="grow">
        <NavLinks items={navigation} />
      </div>

      {/* user navigation (bottom of sidebar) */}
      <NavLinks items={userNavigation} />
    </div>
  )
}

const NavLinks = ({ items }: { items: NavItem[] }) => {
  return (
    <nav>
      <ul role="list" className="flex-col gap-y-2">
        {items.map(item => (
          <li key={item.to} className="py-2">
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                cx("px-2 flex items-center text-sm leading-6 border-l-4 ", {
                  "bg-gray-50 font-bold text-black border-l-primary-500": isActive,
                  "text-gray-500 border-l-transparent hover:border-l-gray-500": !isActive,
                })
              }
            >
              <span className="w-10">
                <item.icon className="h-5 w-5 shrink-0 mx-auto" aria-hidden="true" />
              </span>
              <span>{item.name}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
