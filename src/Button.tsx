import cx from "classnames"

export const Button = ({
  children,
  onClick = () => {},
  size = "md",
  color = "primary",
  className = "",
}: ButtonProps) => {
  return (
    <>
      <button
        type="button"
        onClick={onClick}
        className={cx(
          className,
          sizeStyles[size],
          colorStyles[color],
          "inline-flex items-center rounded border border-transparent",
          "font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 border"
        )}
      >
        {children}
      </button>
    </>
  )
}

// prettier-ignore
const sizeStyles = {
  xs: "text-xs   px-2.5 py-1.5",
  sm: "text-sm   px-3   py-2",
  md: "text-base px-4   py-2",
  lg: "text-lg   px-4   py-2",
  xl: "text-xl   px-6   py-3",
}

// prettier-ignore
const colorStyles = {
  primary:   "bg-primary-600   hover:bg-primary-700   focus:ring-primary-500   text-white     border-transparent ",
  secondary: "bg-secondary-600 hover:bg-secondary-700 focus:ring-secondary-500 text-white     border-transparent ",
  white:     "bg-white         hover:bg-gray-50       focus:ring-gray-500      text-gray-700  border-gray-300    ",
  neutral:   "bg-neutral-600   hover:bg-neutral-700   focus:ring-neutral-500   text-gray-900  border-transparent ",
  danger:    "bg-danger-600    hover:bg-danger-700    focus:ring-danger-500    text-white     border-transparent ",
  warning:   "bg-warning-600   hover:bg-warning-700   focus:ring-warning-500   text-white     border-transparent ",
}

interface ButtonProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  size?: keyof typeof sizeStyles
  color?: keyof typeof colorStyles
}
