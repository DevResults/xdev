import { LocalDate } from "@js-joda/core"
import { Button } from "./Button"
import { getSunday } from "./util/getSunday"
import { getWeekYearDescription } from "./util/getWeekYearDescription"

interface ToolBarProps {
  week: any // I've set this to any right now because I don't know I couldn't recall if it's a good practice to pass the state and setState function like this
  setWeek: any
}

export const Toolbar = ({ week, setWeek }: ToolBarProps) => {
  const navigateTo = (diff: number) => {
    setWeek({
      startOfWeek: week.startOfWeek.plusDays(diff),
      endOfWeek: week.endOfWeek.plusDays(diff),
    })
  }

  const navigateToToday = () => {
    const today = LocalDate.now()
    const startOfWeek = getSunday(today)
    const endOfWeek = startOfWeek.plusDays(6)
    setWeek({
      startOfWeek,
      endOfWeek,
    })
  }

  return (
    <div className="flex flex-row my-2 gap-1 items-center">
      <Button size="xs" onClick={navigateToToday}>
        Today
      </Button>
      <Button size="xs" onClick={() => navigateTo(-7)}>
        {"<"}
      </Button>
      <Button size="xs" onClick={() => navigateTo(7)}>
        {">"}
      </Button>
      <span className="mx-2 text-2xl font-medium">
        {getWeekYearDescription(week.startOfWeek, week.endOfWeek)}
      </span>
    </div>
  )
}
