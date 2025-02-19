import "@ibm/plex/css/ibm-plex.css"
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router"
import { Loading } from "ui/Loading"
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
    <html lang="en" className="h-full bg-white">
      <head>
        <meta name="msapplication-TileColor" content="#000000" />
        <meta name="theme-color" content="#000000" />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/local-maskable-192x192.png" />
        <link rel="mask-icon" href="/favicon.ico" color="#000000" />
        <Meta />
        <Links />
      </head>
      <body className="h-full">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  )
}

export function HydrateFallback() {
  return <Loading />
}

export { ErrorBoundary } from "./ErrorBoundary"
