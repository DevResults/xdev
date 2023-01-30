import { DocumentId } from "automerge-repo"
import { useDocument } from "automerge-repo-react-hooks"
import { DoneData } from "./types"

export function DoneDisplay({ doneId }: DoneDisplayProps) {
  const [done] = useDocument<DoneData>(doneId)
  if (done == null) return null

  const { content } = done

  return <li>{content}</li>
}

interface DoneDisplayProps {
  doneId: DocumentId
}
