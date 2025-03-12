import { Context, Data, E } from "lib/Effect"
import { makeFullCode, type Project } from "./Project"

export type ProjectCollection = Project[]

/**
 * We have particular requirements for looking up projects by code, so we can't just use an index.
 * - You can look up a project by its full code, e.g. `Feature: API` or `Out`
 * - You can look up a project by its subcode, e.g. `Training` or `Project X` as long as there is only one project with that subcode
 */
export const findByCode = (input: string, projects: ProjectCollection) => {
  if (input.length === 0) return E.fail(new ProjectCodeNotFoundError({ input }))

  const _this: ProjectCollection = projects
  return E.gen(function* () {
    const [code, subCode] = input.split(/:\s*/gi).map(s => s.trim().replaceAll(/\s+/g, "-"))

    // see if the code matches a unique fullCode, e.g. `Feature: API` or `Out`
    const fullCode = makeFullCode(code, subCode)
    const fullCodeMatches = _this.find(d => d.fullCode.toLowerCase() === fullCode.toLowerCase())
    if (fullCodeMatches) return fullCodeMatches

    if (!subCode) {
      // see if the code matches a unique subcode, e.g. `Training` or `Project X`
      const subCodeMatches = _this.filter(d => d.subCode?.toLowerCase() === code.toLowerCase())

      if (subCodeMatches.length === 0) {
        return yield* E.fail(new ProjectCodeNotFoundError({ input }))
      }

      // If there are multiple subCode matches, we can't determine which one the user meant
      if (subCodeMatches.length > 1) {
        const matches = subCodeMatches.map(p => p.fullCode)
        return yield* E.fail(new AmbiguousProjectCodeError({ input, matches }))
      }

      return subCodeMatches[0]
    }

    return yield* E.fail(new ProjectCodeNotFoundError({ input }))
  })
}

export class ProvidedProjects extends Context.Tag("ProvidedProjects")<
  ProvidedProjects,
  ProjectCollection
>() {}

// ERRORS

export class ProjectCodeNotFoundError //
  extends Data.TaggedError("ProjectCollection/CodeNotFound")<{ input: string }>
{
  message = `There is no project with code "${this.input}"`
}

export class AmbiguousProjectCodeError //
  extends Data.TaggedError("ProjectCollection/AmbiguousCodeError")<{
    input: string
    matches: string[]
  }>
{
  message = `The project code "${this.input}" could match any of these: ${this.matches.join(",")}`
}
