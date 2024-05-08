import { LocalDate } from "@js-joda/core"
import { NavLink, useLocation, useParams } from "@remix-run/react"
import { Button } from "@ui/button"
import { useNavigationHotkey } from "hooks/useNavigationHotkey"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { formatDateRange } from "lib/formatDateRange"
import { getSunday } from "lib/getSunday"

export const WeekNav = () => {
  const week = useSelectedWeek()
  const start = LocalDate.parse(week.start)
  const end = LocalDate.parse(week.end)

  const { pathname } = useLocation()
  const { date = "" } = useParams()

  const current = pathname.replace(date, getSunday().toString())
  const prev = pathname.replace(date, start.minusWeeks(1).toString())
  const next = pathname.replace(date, start.plusWeeks(1).toString())

  useNavigationHotkey("t", current)
  useNavigationHotkey("p,j,pageup", prev)
  useNavigationHotkey("n,k,pagedown", next)

  return (
    <div className="my-2 flex flex-row items-stretch gap-2">
      <Button asChild className="px-4">
        <NavLink
          title="Previous week (p)"
          relative="path"
          to={prev}
          children={<IconCaretLeftFilled className="size-4" />}
        />
      </Button>
      <Button asChild className="px-4">
        <NavLink
          title="Today (t)"
          relative="path"
          to={current}
          children={
            <>
              <IconCalendarDue className="size-4" />
              <span>Today</span>
            </>
          }
        />
      </Button>
      <Button asChild className="px-4">
        <NavLink
          title="Next week (n)" //
          relative="path"
          to={next}
          children={<IconCaretRightFilled className="size-4" />}
        />
      </Button>
      <span className="mx-2 font-serif text-xl tracking-tight">{formatDateRange(start, end)}</span>
    </div>
  )
}
