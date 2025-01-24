import { NavLink, useLocation } from "@remix-run/react"
import { useNavigationHotkey } from "hooks/useNavigationHotkey"
import { useSelectedYear } from "hooks/useSelectedYear"
import { getCurrentYear } from "lib/getCurrentYear"

export const YearNav = () => {
  const year = useSelectedYear()
  const currentYear = getCurrentYear()

  const { pathname } = useLocation()
  const goToCurrent = pathname.replace(String(year), String(currentYear))
  const goToPrev = pathname.replace(String(year), String(year - 1))
  const goToNext = year < currentYear ? pathname.replace(String(year), String(year + 1)) : pathname

  useNavigationHotkey("t", goToCurrent)
  useNavigationHotkey("p,j,pageup", goToPrev)
  useNavigationHotkey("n,k,pagedown", goToNext)

  return (
    <div className="flex flex-row items-center gap-2 ">
      <span className="mx-2 whitespace-nowrap font-serif tracking-tight">{year}</span>
      <div className="flex flex-row items-center gap-2 rounded-lg border ">
        <NavLink
          className="border-r px-3 py-1"
          title="Previous year (p)"
          relative="path"
          to={goToPrev}
          children={<IconCaretLeftFilled className="size-4" />}
        />
        <NavLink
          className="border-r px-3 py-1"
          title="This year (t)"
          relative="path"
          to={goToCurrent}
          children={<IconCalendarDue className="size-4" />}
        />
        {year < currentYear ?
          <NavLink
            title="Next year (n)"
            className="px-3 py-1"
            relative="path"
            to={goToNext}
            children={<IconCaretRightFilled className="size-4" />}
          />
        : null}
      </div>
    </div>
  )
}
