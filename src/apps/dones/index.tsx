import { WeekNav } from "./components/WeekNav"
import cx from "classnames"
import { useSelectedWeek } from "../../hooks/useSelectedWeek"
import { NavLink } from "react-router-dom"

export const Dones = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {/* top navigation */}
      <div
        className={cx(
          "absolute top-0 z-10 bg-white w-full border-b h-12 shrink-0",
          "flex flex-row gap-2 items-end",
          "pl-16 lg:pl-2", // make room for sidebar button on smaller screens
        )}
      >
        <DonesNav />
      </div>
      {/* week navigation */}
      <div className="px-2">
        <WeekNav />
      </div>
      <div className="px-2 grow">{children}</div>
    </>
  )
}

export const DonesNav = () => {
  const start = useSelectedWeek().start.toString()
  const navs = [
    { to: `/dones/me/${start}`, label: "Me" },
    { to: `/dones/team/${start}`, label: "Team" },
  ]

  return navs.map(({ to, label }) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) =>
        cx([
          "whitespace-nowrap px-2 border-b-4 text-xs uppercase pb-2",
          {
            "border-primary-500 font-extrabold text-black": isActive,
            "border-transparent text-gray-500 hover:border-gray-300": !isActive,
          },
        ])
      }
    >
      {label}
    </NavLink>
  ))
}
