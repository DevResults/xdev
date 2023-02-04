import { DocumentId } from "automerge-repo"
import { useDocument } from "automerge-repo-react-hooks"
import { useSelector } from "react-redux"
import cx from "classnames"

import type { DoneData } from "./types"

import { Likes } from "./Likes.js"
import { selectUserId } from "./store/selectors.js"
import { DoneStyles } from "./DoneStyles"

export function DoneDisplay({ className = "", doneId }: Props) {
  const userId = useSelector(selectUserId)
  const [done, changeDone] = useDocument<DoneData>(doneId)

  if (done == null) return null
  const { content, likes } = done
  const numLikes = likes?.length ?? 0

  function toggleLike() {
    if (userId == null) return
    const newLikes = new Set(likes ?? [])
    newLikes.delete(userId) || newLikes.add(userId)
    changeDone(d => {
      d.likes = [...newLikes]
    })
  }

  return (
    <li
      className={cx(className, "cursor-pointer hover:bg-white")}
      onClick={() => toggleLike()}
    >
      <DoneStyles>
        {content} {!!numLikes && <Likes likes={likes} />}
      </DoneStyles>
    </li>
  )
}

interface Props {
  className?: string
  doneId: DocumentId
}
