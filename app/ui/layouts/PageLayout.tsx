export const PageLayout = ({ nav, children }: Props) => (
  <>
    <div className="h-12 border-b px-4">{nav}</div>
    <div className="grow px-4 py-2">{children}</div>
  </>
)

type Props = {
  nav: React.ReactNode
  children: React.ReactNode
}
