import { S } from "lib/Effect"

export const BrandedSchema = <T>() => S.declare((x: unknown): x is T => true)
