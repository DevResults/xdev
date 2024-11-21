import { useNavigate } from "react-router-dom"
import { useTeam } from "hooks/useTeam"
import { useDones } from "hooks/useDones"
import { DoneImporter } from "ui/DoneImporter"

export default function ImportDones() {
  const { contacts } = useTeam()
  const { add } = useDones()
  const navigate = useNavigate()
  return (
    <DoneImporter
      defaultOpen={true}
      contacts={Object.values(contacts)}
      add={add}
      onClose={() => navigate("..")}
    />
  )
}
