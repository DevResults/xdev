import { useLocalState } from "hooks/useLocalState"
import { UserNameForm } from "./ui/UserNameForm"

export default function Begin() {
  const { userName, updateLocalState } = useLocalState()
  const navigate = useNavigate()

  return (
    <UserNameForm
      userName={userName}
      onSubmit={data => {
        const { n: userName } = data
        updateLocalState({ userName })
        navigate("/auth/setup")
      }}
    />
  )
}
