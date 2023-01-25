import * as React from "react"

export function useLocalStorageState<T>(
  key: string,
  initialValue: T
): [T, React.Dispatch<React.SetStateAction<T>>] {
  const [value, setValue] = React.useState<T>(() => {
    const current = window.localStorage.getItem(key)
    if (!current) return initialValue
    try {
      return JSON.parse(current)
    } catch {
      return current
    }
  })
  React.useEffect(() => {
    if (typeof value === "string") {
      window.localStorage.setItem(key, value)
    } else {
      window.localStorage.setItem(key, JSON.stringify(value))
    }
  }, [key, value])

  return [value, setValue]
}
