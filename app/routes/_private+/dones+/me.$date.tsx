import { useTeam } from "hooks/useTeam"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { useDones } from "./hooks/useDones"
import { CalendarWeek } from "./ui/CalendarWeek"

export default function MyDones() {
  const { user } = useTeam()
  const { start, end } = useSelectedWeek()
  const { forDateRange } = useDones()
  const dones = forDateRange(start, end).filter(d => d.contactId === user.userId)

  return (
    <div className="h-full">
      <CalendarWeek start={start} dones={dones} />
    </div>
  )
}
