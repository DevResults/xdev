import { ParseResult, Schema as S } from "@effect/schema"
import { Effect as E } from "effect"
import { Project, ProjectId } from "./Project"
import { ProvidedProjects } from "./ProjectCollection"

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
