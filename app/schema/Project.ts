import { pipe, S } from "lib/Effect"
import { formatDuration } from "lib/formatDuration"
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
/**
 * Constructs a text input that could be parsed to recreate this entry. This is what is used
 * when the entry is edited.
 */

export const reconstructInput = ({
  durationInHours,
  project,
  client,
  description,
}: {
  durationInHours: number
  project: string
  client: string | undefined
  description?: string
}) =>
  [
    `${formatDuration(durationInHours * 60)}`, // duration in hours
    `#${project}`, // project code
    client ? `@${client}` : undefined, // (maybe) client code
    description,
  ]
    .filter(Boolean)
    .join(" ")
