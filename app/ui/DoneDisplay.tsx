import { useDones } from "hooks/useDones"
import { useTeam } from "hooks/useTeam"
import { cx } from "lib/cx"
import { type ContactId } from "schema/Contact"
import { type DoneEntry } from "schema/DoneEntry"
import { Likes } from "./Likes"

/**
 * Displays a read-only DoneEntry along with the Like button.
 */
export function DoneDisplay({ className = "", done }: Props) {
  // TODO: these don't belong here
  const { user } = useTeam()
  const { update } = useDones()
  const { userId } = user

  if (done === undefined) return null

  const { content, likes } = done
  const likesCount = likes?.length ?? 0

  function toggleLike() {
    const newLikes = new Set(likes ?? [])
    if (!newLikes.delete(userId as ContactId)) newLikes.add(userId as ContactId)
    update({ ...done, likes: [...newLikes] })
  }

  return (
    <li
      title="Click to like"
      className={cx(className, "done-entry cursor-pointer hover:bg-white")}
      onClick={toggleLike}
    >
      <span className="whitespace-pre-line">{content}</span>
      {likesCount ?
        <Likes likes={[...likes]} />
      : null}
    </li>
  )
}

type Props = {
  className?: string
  done: DoneEntry
}
