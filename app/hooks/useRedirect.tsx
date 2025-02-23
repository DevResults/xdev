/* eslint-disable @typescript-eslint/no-unsafe-assignment */ // state is any

import { useLocation, useNavigate } from "react-router"
import { useEffect } from "react"

export function useRedirect({ from, to, condition = true }: Params) {
  const { pathname, state } = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    if (!condition) return
    if (typeof from === "string" && pathname === from) {
      console.log(`redirecting from ${from} to ${to}`)
      void navigate(to, { state })
    } else if (from instanceof RegExp && from.test(pathname)) {
      const newTo = pathname.replace(from, to)
      console.log(`redirecting from ${from} to ${newTo}`)
      void navigate(newTo, { state })
    }
  }, [pathname])
}

type Params = {
  from: string | RegExp
  to: string
  condition?: boolean
}
