import { AuthContextProvider } from "context/auth/AuthContextProvider"
import { DbProvider } from "context/db/DbProvider"
import { AppLayout } from "ui/AppLayout"

export default function Private() {
  return (
    <AuthContextProvider>
      <DbProvider>
        <AppLayout>
          <Outlet />
        </AppLayout>
      </DbProvider>
    </AuthContextProvider>
  )
}
