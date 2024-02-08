import cx from "classnames"
import { NavLink } from "react-router-dom"
import { useSelectedWeek } from "./hooks/useSelectedWeek"

const shared = "whitespace-nowrap py-2 px-1 border-b-2 text-xs mr-4 uppercase"
const active = "border-black font-extrabold text-black"
const inactive =
  "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"

export const getClassName = ({ isActive }: { isActive: boolean }) =>
  cx([shared, isActive ? active : inactive])

export const DonesNav = () => {
  const start = useSelectedWeek().start.toString()
  const navs = [
    { to: `/dones/me/${start}`, label: "Me" },
    { to: `/dones/team/${start}`, label: "Team" },
  ]

  return (
    <div className="p-2 h-12">
      {navs.map(({ to, label }) => (
        <NavLink key={to} to={to} className={getClassName}>
          {label}
        </NavLink>
      ))}
    </div>
  )
}
