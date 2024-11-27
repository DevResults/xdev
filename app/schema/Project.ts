import { ParseResult, Schema as S } from "@effect/schema"
import { Collection } from "context/Database/Collection"
import { Context, Effect as E, Either, pipe } from "effect"
import { BaseError } from "./BaseError"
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

// COLLECTION
export class ProjectCollection extends Collection<"projects", Project> {
  override readonly name = "projects" as const

  override readonly indexes = {
    code: { unique: true },
  } as const

  override readonly encode = Project.encode
}

// PROVIDER

/** Give this class a list of projects and you can use it to look projects by ID or by code  */
export class ProjectsProvider {
  private readonly index: Record<ProjectId, Project> = {}

  constructor(private readonly projects: Project[]) {
    this.index = Object.fromEntries(projects.map(project => [project.id, project])) // turn array into map by id
  }

  getById = (id: ProjectId) => {
    const project = this.index[id]
    return project ? E.succeed(project) : E.fail(new IdNotFoundError({ id }))
  }

  getByCode(input: string) {
    const [code, subCode] = input.split(/:\s*/gi).map(s => s.trim().replaceAll(/\s+/g, "-"))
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
    // entering `API` when there's `Feature: API` and `Support: API`), then we don't have a match
    return (
      results.length === 0 ? E.fail(new CodeNotFoundError({ input }))
      : results.length > 1 ?
        E.fail(new AmbiguousCodeError({ input, matches: results.map(p => p.fullCode) }))
      : E.succeed(results[0])
    )
  }
}

export class ProvidedProjects extends Context.Tag("Projects")<
  ProvidedProjects,
  ProjectsProvider
>() {}

// TRANSFORMATIONS

export const ProjectFromId = S.transformOrFail(ProjectId, Project, {
  strict: true,
  decode: (id, _, ast) =>
    E.gen(function* () {
      const projects = yield* ProvidedProjects
      const result = yield* E.either(projects.getById(id))

      if (Either.isLeft(result)) {
        const error = result.left
        return yield* ParseResult.fail(new ParseResult.Type(ast, id, error.message))
      }

      const project = result.right
      return yield* ParseResult.succeed(project)
    }),

  encode: p => ParseResult.succeed(ProjectId.make(p.id)),
})

// ERRORS

export class IdNotFoundError extends BaseError("ProjectsProvider/IdNotFound") {
  constructor(context: { id: ProjectId }) {
    super(`The project ID "${context.id}" doesn't match a known project`, context)
  }
}

export class CodeNotFoundError extends BaseError("ProjectsProvider/CodeNotFound") {
  constructor(context: { input: string }) {
    super(`The project code "${context.input}" doesn't match a known project`, context)
  }
}

export class AmbiguousCodeError extends BaseError("ProjectsProvider/AmbiguousCodeError") {
  constructor(context: { input: string; matches: string[] }) {
    const { input, matches } = context
    super(`The project code "${input}" could match any of these: ${matches.join(",")}`, context)
  }
}
