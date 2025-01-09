import { cx } from "lib/cx"

/** Container with secondary navigation for everything to the right of the sidebar */
export const PageLayout = ({ nav, children, removePadding = false }: Props) => (
  <>
    <div className="h-12 border-b  px-4 max-lg:pl-16">{nav}</div>
    <div className={cx("h-full overflow-auto", { "p-4": !removePadding })}>{children}</div>
  </>
)

type Props = {
  nav: React.ReactNode
  children: React.ReactNode
  removePadding?: boolean
}
