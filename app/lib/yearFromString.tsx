import { getCurrentYear } from "./getCurrentYear"
import { isNumeric } from "./isNumeric"

export const yearFromString = (s: string | undefined) => {
  if (s === undefined) return undefined
  if (!isNumeric(s)) return undefined

  const year = Number.parseInt(s, 10)

  const min = 2000
  const max = getCurrentYear()
  if (year < min || year > max) return undefined

  return year
}
