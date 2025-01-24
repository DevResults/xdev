import { NavLink, useLocation, useParams } from "@remix-run/react"
import { useNavigationHotkey } from "hooks/useNavigationHotkey"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { formatDateRange } from "lib/formatDateRange"
import { getSunday } from "lib/getSunday"

export const WeekNav = () => {
  const { start, end } = useSelectedWeek()

  const { pathname } = useLocation()
  const { date = "" } = useParams()

  const goToCurrent = pathname.replace(date, getSunday().toString())
  const toToPrev = pathname.replace(date, start.minusWeeks(1).toString())
  const goToNext = pathname.replace(date, start.plusWeeks(1).toString())

  useNavigationHotkey("t", goToCurrent)
  useNavigationHotkey("p,j,pageup", toToPrev)
  useNavigationHotkey("n,k,pagedown", goToNext)

  return (
    <div className="flex flex-row items-center gap-2 ">
      <span className="whitespace-nowrap font-serif tracking-tight">
        {formatDateRange(start, end)}
      </span>

      <div className="flex flex-row items-center gap-2 rounded-lg border ">
        <NavLink
          className="border-r px-3 py-1"
          title="Previous week (p)"
          relative="path"
          to={toToPrev}
          children={<IconCaretLeftFilled className="size-4" />}
        />
        <NavLink
          className="border-r px-3 py-1"
          title="Today (t)"
          relative="path"
          to={goToCurrent}
          children={
            <>
              <IconCalendarDue className="size-4" />
            </>
          }
        />
        <NavLink
          className="px-3 py-1"
          title="Next week (n)" //
          relative="path"
          to={goToNext}
          children={<IconCaretRightFilled className="size-4" />}
        />
      </div>
    </div>
  )
}
