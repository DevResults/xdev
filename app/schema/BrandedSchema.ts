import { Schema as S } from "@effect/schema"

export const BrandedSchema = <T>() => S.declare((x: unknown): x is T => true)
