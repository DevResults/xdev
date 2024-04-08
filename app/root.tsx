import { Outlet, Scripts, ScrollRestoration } from "@remix-run/react"
import { ErrorScreen } from "./ui/ErrorScreen"
import { Loading } from "./ui/Loading"

import "@ibm/plex/css/ibm-plex.css"
import "./index.css"

export default function App() {
  return <Outlet />
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Scripts />
      <ScrollRestoration />
    </>
  )
}

export function HydrateFallback() {
  return <Loading />
}

export function ErrorBoundary() {
  return <ErrorScreen />
}
