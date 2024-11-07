import { useDones } from "hooks/useDones"
import { useSelectedWeek } from "hooks/useSelectedWeek"
import { useTeam } from "hooks/useTeam"
import { TeamDones } from "./ui/TeamDones"

export default function Dones() {
  const { start, end } = useSelectedWeek()
  const { forDateRange, update } = useDones()
  const { self, contacts } = useTeam()

  return (
    <TeamDones
      dones={forDateRange(start, end)}
      contacts={contacts}
      self={self}
      updateLikes={(id, likes) => update({ id, likes })}
    />
  )
}
