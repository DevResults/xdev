import { Button } from "@ui/button"
import { Field, FieldGroup, Label } from "ui/Fieldset"
import { Input } from "ui/Input"
import { Munge } from "ui/Munge"
import { button } from "ui/cva/button"

export const UserNameForm = ({ onSubmit, onChange, userName }: Props) => {
  return (
    <form className="" onSubmit={onSubmit} autoComplete="off">
      <h2>Welcome to XDev</h2>
      <FieldGroup>
        <Field>
          <Label>
            Enter your <Munge>name</Munge> to get started
          </Label>
          <Input autoComplete="off" autoFocus={true} value={userName} onChange={onChange} />
        </Field>
        <Button
          type="submit"
          color="blue"
          className={cx(button({ intent: "primary" }), "justify-center sm:justify-stretch")}
        >
          Continue
        </Button>
      </FieldGroup>
    </form>
  )
}

type Props = {
  onSubmit: (e: React.FormEvent) => void
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  userName: string
}
