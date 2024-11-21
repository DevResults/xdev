import { useNavigate } from "react-router-dom"
import { useTeam } from "hooks/useTeam"
import { useDones } from "hooks/useDones"
import { DoneGenerator } from "ui/DoneGenerator"

export default function generateDones() {
  const { contacts } = useTeam()
  const { add, destroyAll } = useDones()
  const navigate = useNavigate()
  return (
    <DoneGenerator
      defaultOpen={true}
      contacts={Object.values(contacts)}
      add={add}
      destroyAll={destroyAll}
      onClose={() => navigate("..")}
    />
  )
}
