import { useRedirect } from "hooks/useRedirect"
import { Outlet } from "react-router-dom"
import { PageLayout } from "ui/layouts/PageLayout"
import { SecondaryNav } from "ui/SecondaryNav"

export default function DevTools() {
  useRedirect({ from: "/devtools", to: "/devtools/danger" })

  return (
    <>
      <PageLayout
        nav={<SecondaryNav heading="Dev tools" items={[{ to: "danger", label: "Danger zone" }]} />}
      >
        <Outlet />
      </PageLayout>
    </>
  )
}
