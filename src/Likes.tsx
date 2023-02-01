import { useSelector } from "react-redux"
import { selectUserId } from "./store/selectors.js"
import { likesDescription } from "./util/likesDescription.js"

export function Likes({ likes }: LikesProps) {
  const userId = useSelector(selectUserId)
  const numLikes = likes?.length ?? 0
  if (numLikes === 0) return null

  return (
    <span title={likesDescription(likes, userId!)}>
      👍🏿
      <span className="pl-1">{numLikes}</span>
    </span>
  )
}

interface LikesProps {
  likes: string[]
}
