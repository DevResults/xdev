import { Outlet } from "@remix-run/react"
import { AuthContextProvider } from "context/auth/AuthContextProvider"
import { DbProvider } from "context/db/DbProvider"
import { useTeam } from "hooks/useTeam"
import { AppLayout } from "ui/layouts/AppLayout"

export default function Private() {
  return (
    <AuthContextProvider>
      <DbProvider>
        <Layout>
          <Outlet />
        </Layout>
      </DbProvider>
    </AuthContextProvider>
  )
}

function Layout({ children }: { children: React.ReactNode }) {
  const { self } = useTeam()
  return <AppLayout self={self}>{children}</AppLayout>
}
