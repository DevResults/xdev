/** returns a new array in the same order with only the unique values */
const unique = <T>(arr: T[]) => Array.from(new Set(arr))
