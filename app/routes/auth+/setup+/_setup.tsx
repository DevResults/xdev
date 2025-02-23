import { useNavigate } from "react-router"
import { useLocalState } from "hooks/useLocalState"
import { SetupOptions } from "ui/SetupOptions"

export default function AuthSetupPage() {
  const { userName } = useLocalState()
  const navigate = useNavigate()
  if (!userName) void navigate("/auth/begin")

  return <SetupOptions />
}
