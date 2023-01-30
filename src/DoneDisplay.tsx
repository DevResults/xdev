import { DocumentId } from "automerge-repo"
import { useDocument } from "automerge-repo-react-hooks"
import { useLocalState } from "./hooks/useLocalState"
import { DoneData } from "./types"

export function DoneDisplay({ doneId }: DoneDisplayProps) {
  const [{ userId }] = useLocalState()
  const [done, changeDone] = useDocument<DoneData>(doneId)
  if (done == null) return null

  const { id, content, likes } = done
  const numLikes = likes?.length ?? 0

  function toggleLike(id: DocumentId) {
    if (userId == null) return
    const newLikes = new Set(likes ?? [])
    newLikes.delete(userId) || newLikes.add(userId)
    changeDone(d => {
      d.likes = [...newLikes]
    })
  }

  return (
    <li>
      <div
        className="cursor-pointer hover:bg-white"
        onClick={() => toggleLike(id)}
      >
        {content}{" "}
        {numLikes ? (
          <>
            <span title={likes.join(",")}>👍🏿</span>
            {numLikes > 1 ? <span className="pl-1">{numLikes}</span> : null}
          </>
        ) : null}
      </div>
    </li>
  )
}

interface DoneDisplayProps {
  doneId: DocumentId
}
