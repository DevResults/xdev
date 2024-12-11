import { type Contact, type ContactId } from "schema/Contact"
import { likesDescription } from "lib/likesDescription"

export function Likes({ likes, self }: Props) {
  const numLikes = likes?.length ?? 0
  if (numLikes === 0) return null

  return (
    <span
      className="block font-sans text-xs text-neutral-400"
      title={likesDescription(likes, self.id)}
    >
      <IconHeartFilled className="relative -top-px inline-block size-3 text-primary" />
      <span className="pl-1">{numLikes}</span>
    </span>
  )
}

type Props = {
  likes: ContactId[]
  self: Contact
}
