import { ParseResult, Schema as S } from "@effect/schema"
import { Collection } from "context/Database/Collection"
import { Context, Effect as E, Either, pipe } from "effect"
import tailwindColors from "tailwindcss/colors"
import { stripUndefined } from "lib/stripUndefined"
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

export type ProjectEncoded = typeof Project.Encoded

// COLLECTION

export class ProjectCollection extends Collection<"projects", Project> {
  override readonly name = "projects" as const

  override readonly indexes = {
    fullCode: { unique: true },
    code: { unique: false },
    subCode: { unique: false },
  } as const

  override readonly encode = Project.encode

  /**
   * We have particular requirements for looking up projects by code, so we can't just use an index.
   * - You can look up a project by its full code, e.g. `Feature: API` or `Out`
   * - You can look up a project by its subcode, e.g. `Training` or `Project X` as long as there is only one project with that subcode
   */
  findByCode = (input: string) => {
    if (input.length === 0) return E.fail(new ProjectCodeNotFoundError({ input }))

    const _this: ProjectCollection = this
    return E.gen(function* () {
      const [code, subCode] = input.split(/:\s*/gi).map(s => s.trim().replaceAll(/\s+/g, "-"))

      // see if the code matches a unique fullCode, e.g. `Feature: API` or `Out`
      const fullCode = makeFullCode(code, subCode)
      const fullCodeMatches = yield* E.either(_this.findBy("fullCode", fullCode))
      if (Either.isRight(fullCodeMatches)) return fullCodeMatches.right

      if (!subCode) {
        // see if the code matches a unique subcode, e.g. `Training` or `Project X`
        const subCodeMatches = yield* _this.findBy("subCode", code)

        if (subCodeMatches.length === 0) {
          return yield* E.fail(new ProjectCodeNotFoundError({ input }))
        }

        // If there are multiple subCode matches, we can't determine which one the user meant
        if (subCodeMatches.length > 1) {
          const matches = subCodeMatches.map(p => p.fullCode)
          return yield* E.fail(new AmbiguousProjectCodeError({ input, matches }))
        }

        return yield* E.succeed(subCodeMatches[0])
      }

      return yield* E.fail(new ProjectCodeNotFoundError({ input }))
    })
  }
}

export const makeFullCode = (code: string, subCode?: string) =>
  subCode ? `${code}: ${subCode}` : code

export class ProvidedProjects extends Context.Tag("ProvidedProjects")<
  ProvidedProjects,
  ProjectCollection
>() {}

// TRANSFORMATIONS

export const ProjectFromId = S.transformOrFail(ProjectId, S.typeSchema(Project), {
  strict: true,
  decode: (id, _, ast) =>
    E.gen(function* () {
      const projects = yield* ProvidedProjects
      return yield* projects.find(id)
    }).pipe(E.mapError(error => new ParseResult.Type(ast, id, error.message))),

  encode: p => ParseResult.succeed(ProjectId.make(p.id)),
})

// ERRORS

export class ProjectCodeNotFoundError extends BaseError("ProjectCollection/CodeNotFound") {
  constructor(context: { input: string }) {
    super(`The project code "${context.input}" doesn't match a known project`, context)
  }
}

export class AmbiguousProjectCodeError extends BaseError("ProjectCollection/AmbiguousCodeError") {
  constructor(context: { input: string; matches: string[] }) {
    const { input, matches } = context
    super(`The project code "${input}" could match any of these: ${matches.join(",")}`, context)
  }
}

const colorNames: Array<keyof typeof tailwindColors> = [
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
]
