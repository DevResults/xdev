import { useLocalState } from "./hooks/useLocalState"
import { likesDescription } from "./util/likesDescription"

export function Likes({ likes }: LikesProps) {
  const [{ userId }] = useLocalState()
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
