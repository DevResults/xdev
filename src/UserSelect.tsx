import * as React from "react"
import { USERS } from "./users"

interface SelectProps {
  value: string
  onChange: (newValue: string) => void
}

export const UserSelect = ({ value, onChange }: SelectProps) => {
  function valueChanged(event: React.ChangeEvent<HTMLSelectElement>) {
    onChange(event.target.value)
  }

  return (
    <select value={value} onChange={valueChanged}>
      <option value="" disabled>
        Sign in...
      </option>
      {USERS.map(user => (
        <option value={user.userId}>
          {user.firstName} {user.lastName}
        </option>
      ))}
    </select>
  )
}
