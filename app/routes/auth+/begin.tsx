import { useNavigate } from "@remix-run/react"
import { useLocalState } from "hooks/useLocalState"
import { UserNameForm } from "./ui/UserNameForm"

export default function Begin() {
  const { userName, updateLocalState } = useLocalState()
  const navigate = useNavigate()

  return (
    <UserNameForm
      userName={userName}
      onSubmit={({ n: userName }) => {
        updateLocalState({ userName })
        navigate("/auth/setup")
      }}
    />
  )
}
