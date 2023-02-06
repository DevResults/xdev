import { DocumentId } from "automerge-repo"
import { useDocument } from "automerge-repo-react-hooks"
import cx from "classnames"
import { useSelector } from "react-redux"

import type { DoneData } from "../types"

import { Likes } from "."
import { selectUserId } from "../store"

export function DoneDisplay({ className = "", doneId }: Props) {
  const userId = useSelector(selectUserId)
  const [doneData, changeDoneData] = useDocument<DoneData>(doneId)

  if (doneData == null) return null
  const { content, likes } = doneData
  const numLikes = likes?.length ?? 0

  function toggleLike() {
    if (userId == null) return
    const newLikes = new Set(likes ?? [])
    newLikes.delete(userId) || newLikes.add(userId)
    changeDoneData(d => {
      d.likes = [...newLikes]
    })
  }

  return (
    <li
      className={cx(className, "done-entry cursor-pointer hover:bg-white")}
      onClick={() => toggleLike()}
    >
      {content} {!!numLikes && <Likes likes={likes} />}
    </li>
  )
}

interface Props {
  className?: string
  doneId: DocumentId
}
