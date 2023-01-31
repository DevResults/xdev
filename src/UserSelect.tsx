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
    <div className="block m-auto w-52 p-6 bg-white border border-gray-200 rounded-lg shadow">
      <select value={value} onChange={valueChanged}>
        <option value="" disabled>
          Sign in...
        </option>
        {USERS.map(({ userId, firstName, lastName }) => (
          <option key={userId} value={userId}>
            {firstName} {lastName}
          </option>
        ))}
      </select>
    </div>
  )
}
