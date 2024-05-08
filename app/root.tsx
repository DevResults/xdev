import "@ibm/plex/css/ibm-plex.css"
import { Links, Outlet, Scripts, ScrollRestoration } from "@remix-run/react"
import { Loading } from "./ui/Loading"
import "./index.css"

export default function App() {
  return (
    <>
      <Outlet />
      <Links />
    </>
  )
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

export { ErrorBoundary } from "./ErrorBoundary"
