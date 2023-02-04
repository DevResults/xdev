import { DocumentId } from "automerge-repo"
import { useDocument } from "automerge-repo-react-hooks"
import { useSelector } from "react-redux"

import type { DoneData } from "./types"

import { Likes } from "./Likes.js"
import { selectUserId } from "./store/selectors.js"

export function DoneDisplay({ className = "", doneId }: Props) {
  const userId = useSelector(selectUserId)
  const [done, changeDone] = useDocument<DoneData>(doneId)

  if (done == null) return null
  const { id, content, likes } = done
  const numLikes = likes?.length ?? 0

  // TODO: id is unused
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
        {content} {!!numLikes && <Likes likes={likes} />}
      </div>
    </li>
  )
}

interface Props {
  className?: string
  doneId: DocumentId
}
