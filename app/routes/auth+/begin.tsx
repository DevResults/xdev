import { useLocalState } from "hooks/useLocalState"
import { UserNameForm } from "./ui/UserNameForm"

export default function Begin() {
  const { updateLocalState } = useLocalState()
  const [userName, setUserName] = useState<string>("")
  const navigate = useNavigate()

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (userName === undefined || userName.length === 0) return
    updateLocalState({ userName })
    navigate("/auth/setup")
  }

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserName(e.target.value)
  }

  return <UserNameForm onSubmit={onSubmit} onChange={onChange} userName={userName} />
}
