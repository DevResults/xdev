import { useLocalState } from "hooks/useLocalState"
import { Button } from "ui/Button"
import { Field, FieldGroup, Label } from "ui/Fieldset"
import { Input } from "ui/Input"
import { Munge } from "ui/Munge"
import { button } from "ui/cva/button"

export default function UserName() {
  const { updateLocalState } = useLocalState()
  const [userName, setUserName] = useState<string>("")
  const navigate = useNavigate()

  const onSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault()
    if (userName === undefined || userName.length === 0) return
    updateLocalState({ userName })
    navigate("/auth/setup")
  }

  return (
    <form className="" onSubmit={onSubmit} autoComplete="off">
      <h2>Welcome to XDev</h2>
      <FieldGroup>
        <Field>
          <Label>
            Enter your <Munge>name</Munge> to get started
          </Label>

          <Input
            autoComplete="off"
            autoFocus={true}
            value={userName}
            onChange={e => setUserName(e.target.value)}
            // className="textbox-auth"
          />
        </Field>
        <Button
          type="submit"
          color="blue"
          className="block"
          // className={cx(button({ intent: "primary" }), "justify-center sm:justify-stretch")}
        >
          Continue
        </Button>
      </FieldGroup>
    </form>
  )
}
