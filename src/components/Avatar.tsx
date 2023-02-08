import cx from "classnames"

import { USERS } from "../users"

export const Avatar = ({ className = "", size = "md", userId }: Props) => {
  const user = USERS.find(d => d.userId === userId)
  if (user === undefined) return null

  return (
    <img
      src={user?.avatarUrl}
      className={cx(
        "inline-block rounded-full border border-white",
        sizeStyles[size],
        className
      )}
      title={`${user.firstName} ${user.lastName}`}
    />
  )
}

const sizeStyles = {
  sm: "w-6 h-6",
  md: "w-9 h-9",
  lg: "w-12 h-12",
}

type Props = {
  className?: string
  size?: keyof typeof sizeStyles
  userId: string
}
