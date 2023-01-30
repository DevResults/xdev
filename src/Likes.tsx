import { useLocalState } from "./hooks/useLocalState"

export function Likes({ likes }: LikesProps) {
  const [{ userId }] = useLocalState()
  const numLikes = likes?.length ?? 0
  if (numLikes === 0) return null

  const sortedLikes = likes.slice().sort()
  const index = sortedLikes.indexOf(userId!)
  if (index >= 0) {
    sortedLikes.splice(index, 1)
    sortedLikes.push("you")
  }

  let title = null
  switch (numLikes) {
    case 1:
      title = sortedLikes[0]
      break
    case 2:
      title = sortedLikes.join(" and ")
      break
    default:
      title = `${sortedLikes.slice(0, numLikes - 1).join(", ")}, and ${
        sortedLikes[numLikes - 1]
      }`
      break
  }
  title += " liked this"

  return (
    <span title={title}>
      👍🏿
      <span className="pl-1">{numLikes}</span>
    </span>
  )
}

interface LikesProps {
  likes: string[]
}
