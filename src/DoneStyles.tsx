import cx from "classnames"
import { ReactNode } from "react"

export const DoneStyles = ({ className = "", children }: Props) => {
  const styles = cx([className, `block font-serif text-sm leading-tight`])
  return <p className={styles}>{children}</p>
}

type Props = {
  className?: string
  children: ReactNode
}
