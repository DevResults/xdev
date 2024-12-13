import { Schema as S } from "@effect/schema"
import { pipe } from "effect"
import { stripUndefined } from "lib/stripUndefined"
import { Cuid } from "./Cuid"
import { withDefault, withDefaultId } from "./lib/withDefault"

export const ProjectId = pipe(Cuid, S.brand("ProjectId"))
export type ProjectId = typeof ProjectId.Type

export class Project extends S.Class<Project>("Project")({
  id: withDefaultId(ProjectId),
  code: S.String,
  subCode: S.optional(S.String),
  description: S.optional(S.String),
  requiresClient: S.Boolean.pipe(withDefault(() => false)),
  color: S.optional(S.String),
  timestamp: S.DateFromNumber.pipe(withDefault(() => new Date())),
}) {
  static decode = S.decodeSync(Project)
  static encode = (project: Project) =>
    pipe(
      project, //
      S.encodeSync(Project),
      stripUndefined,
    )

  get fullCode() {
    return makeFullCode(this.code, this.subCode)
  }
}

export const makeFullCode = (code: string, subCode?: string) =>
  subCode ? `${code}: ${subCode}` : code

export type ProjectEncoded = typeof Project.Encoded
