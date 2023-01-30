export function Likes({ likes }: LikesProps) {
  const numLikes = likes?.length ?? 0
  return (
    <>
      <span title={likes.join(",")}>👍🏿</span>
      {numLikes > 1 ? <span className="pl-1">{numLikes}</span> : null}
    </>
  )
}

interface LikesProps {
  likes: string[]
}
