import { useDatabase } from "hooks/useDatabase"
import { useTeam } from "hooks/useTeam"
import { $ } from "lib/Effect"
import { useNavigate } from "react-router-dom"
import { DoneEntry } from "schema/DoneEntry"
import { DoneGenerator } from "ui/DoneGenerator"

export default function generateDones() {
  const { contacts } = useTeam()
  const { doneEntries } = useDatabase()

  const navigate = useNavigate()
  return (
    <DoneGenerator
      defaultOpen={true}
      contacts={Object.values(contacts)}
      add={done => $(doneEntries.add(new DoneEntry(done)))}
      destroyAll={() => $(doneEntries.destroyAll())}
      onClose={() => navigate("..")}
    />
  )
}
