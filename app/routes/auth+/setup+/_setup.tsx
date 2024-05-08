import { useNavigate } from "@remix-run/react"
import { useLocalState } from "hooks/useLocalState"
import { SetupOptions } from "../ui/SetupOptions"

export default function AuthChoices() {
  const { userName } = useLocalState()
  const navigate = useNavigate()
  if (!userName) navigate("/auth/begin")

  return <SetupOptions />
}
