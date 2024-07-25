import { useAuth } from "hooks/useAuth"
import { cx } from "lib/cx"
import { type DoneData } from "types/types"
import { useDones } from "../hooks/useDones"
import { Likes } from "./Likes"

export function DoneDisplay({ className = "", done }: Props) {
  const { user } = useAuth()
  const { updateLikes } = useDones()
  const { userId } = user

  if (done === undefined) return null

  const { content, likes } = done
  const likesCount = likes?.length ?? 0

  function toggleLike() {
    const newLikes = new Set(likes ?? [])
    if (!newLikes.delete(userId)) newLikes.add(userId)
    done.likes = [...newLikes]
    updateLikes(done)
  }

  return (
    <li className={cx(className, "done-entry cursor-pointer hover:bg-white")} onClick={toggleLike}>
      <span className="whitespace-pre-line">{content}</span>
      {likesCount ?
        <Likes likes={likes} />
      : null}
    </li>
  )
}

type Props = {
  className?: string
  done: DoneData
}
