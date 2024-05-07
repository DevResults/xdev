import { useNavigate } from "@remix-run/react"
import { useHotkeys } from "react-hotkeys-hook"

export function useNavigationHotkey(keys: string, path: string) {
  const navigate = useNavigate()
  useHotkeys(keys, e => {
    e.preventDefault()
    navigate(path, { relative: "path" })
  })
}
