import { useSelector } from "react-redux"
import { selectUserId } from "../store/selectors.js"
import { likesDescription } from "../util/likesDescription.js"

export function Likes({ likes }: Props) {
  const userId = useSelector(selectUserId)
  const numLikes = likes?.length ?? 0
  if (numLikes === 0) return null

  return (
    <span
      className="block text-gray-500 text-xs font-sans"
      title={likesDescription(likes, userId!)}
    >
      👍🏿<span className="pl-1">{numLikes}</span>
    </span>
  )
}

interface Props {
  likes: string[]
}
