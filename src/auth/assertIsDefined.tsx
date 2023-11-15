export const assertIsDefined = <T extends unknown>(
  x: T | undefined,
  msg: string
): x is T => {
  if (x === undefined) throw new Error(msg)
  return true
}
