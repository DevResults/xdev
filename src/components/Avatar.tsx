import cx from "classnames"
import { USERS } from "../users"

export const Avatar = ({ className = "", size = "md", userId }: Props) => {
  return (
    // <img
    //   src={user?.avatarUrl}
    //   className={cx(
    //     "inline-block rounded-full border border-white",
    //     sizeStyles[size],
    //     className
    //   )}
    //   title={`${user.firstName} ${user.lastName}`}
    // />
    <div
      className={cx(
        "rounded-full border border-white bg-gray-500 text-white font-extrabold flex content-center justify-center items-center",
        sizeStyles[size],
        className
      )}
      title={userId}
    >
      {userId.slice(0, 1).toLocaleUpperCase()}
    </div>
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
