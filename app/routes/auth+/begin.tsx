import { useNavigate } from "@remix-run/react"
import { useLocalState } from "hooks/useLocalState"
import { UserNameForm } from "ui/UserNameForm"

export default function AuthBeginPage() {
  const { userName, update } = useLocalState()
  const navigate = useNavigate()

  return (
    <UserNameForm
      userName={userName}
      onSubmit={({ n: userName }) => {
        update({ userName })
        navigate("/auth/setup")
      }}
    />
  )
}
