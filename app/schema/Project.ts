import { ParseResult, Schema as S } from "@effect/schema"
import { Context, Effect as E, pipe } from "effect"
import { Cuid } from "./Cuid"
import { withDefault, withDefaultId } from "./withDefault"

export const ProjectId = pipe(Cuid, S.brand("ProjectId"))
export type ProjectId = typeof ProjectId.Type

export class Project extends S.Class<Project>("Project")({
  id: withDefaultId(ProjectId),
  code: S.String,
  subCode: S.optional(S.String),
  description: S.optional(S.String),
  requiresClient: S.Boolean.pipe(withDefault(() => false)),
}) {
  static decode = S.decodeSync(Project)
  static encode = S.encodeSync(Project)

  get fullCode() {
    return this.subCode ? `${this.code}: ${this.subCode}` : this.code
  }
}

// PROVIDER

/** Give this class a list of projects and you can use it to look projects by ID or by code  */
export class ProjectsProvider {
  private readonly index: Record<ProjectId, Project> = {}

  constructor(private readonly projects: Project[]) {
    this.index = Object.fromEntries(projects.map(project => [project.id, project])) // turn array into map by id
  }

  getById = (id: ProjectId) => this.index[id]

  getByCode = (input: string) => {
    const [code, subCode] = input.split(/:\s*/gi)
    const results = this.projects.filter(p => {
      // match on both code and subCode
      if (
        p.code.toLowerCase() === code.toLowerCase() &&
        p.subCode?.toLowerCase() === subCode?.toLowerCase()
      )
        return true

      // match on subCode only
      if (p.subCode?.toLowerCase() === code.toLowerCase()) return true

      // no match
      return false
    })

    // if we've matched on multiple codes (probably non-unique subCodes that aren't prefixed, like
    // entering `API` when there's `Feature: API` and `Support: API`), then we  return `undefined`
    // as if we haven't found a match
    if (results.length > 1) return undefined

    return results[0]
  }
}

export class Projects extends Context.Tag("Projects")<Projects, ProjectsProvider>() {}

// TRANSFORMATIONS

export const ProjectFromId = S.transformOrFail(ProjectId, Project, {
  strict: true,
  decode: (id, _, ast) =>
    Projects.pipe(
      E.andThen(projects => {
        const project = projects.getById(id)
        return project ?
            ParseResult.succeed(project)
          : ParseResult.fail(new ParseResult.Type(ast, id, `Project with ID "${id}" not found`))
      }),
    ),
  encode: p => E.succeed(ProjectId.make(p.id)),
})
