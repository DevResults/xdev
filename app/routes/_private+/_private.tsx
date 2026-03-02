import { Outlet } from "@remix-run/react"
import { AuthContextProvider } from "context/Auth/AuthContextProvider"
import { DatabaseContextProvider } from "context/Database/DatabaseContextProvider"
import { useTeam } from "hooks/useTeam"
import { AppLayout } from "ui/layouts/AppLayout"
import { Loading } from "ui/Loading"

export default function PrivateLayout() {
  return (
    <AuthContextProvider>
      <DatabaseContextProvider>
        <Layout>
          <Outlet />
        </Layout>
      </DatabaseContextProvider>
    </AuthContextProvider>
  )
}

function Layout({ children }: { children: React.ReactNode }) {
  const { self } = useTeam()
  if (self === undefined) return <Loading />

  return <AppLayout self={self}>{children}</AppLayout>
}
