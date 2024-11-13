import { Outlet } from "@remix-run/react"
import { AuthContextProvider } from "context/Auth/AuthContextProvider"
import { useTeam } from "hooks/useTeam"
import { AppLayout } from "ui/layouts/AppLayout"

export default function Private() {
  return (
    <AuthContextProvider>
      <Layout>
        <Outlet />
      </Layout>
    </AuthContextProvider>
  )
}

function Layout({ children }: { children: React.ReactNode }) {
  const { self } = useTeam()
  return <AppLayout self={self}>{children}</AppLayout>
}
