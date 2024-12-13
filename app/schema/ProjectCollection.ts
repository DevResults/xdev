import { Collection } from "context/Database/Collection"
import { Context, Effect as E, Either } from "effect"
import { by } from "lib/by"
import { $ } from "lib/Effect"
import tailwindColors from "tailwindcss/colors"
import { BaseError } from "./BaseError"
import { Project } from "./Project"

export class ProjectCollection extends Collection<"projects", Project> {
  override readonly name = "projects" as const

  override readonly indexes = {
    fullCode: { unique: true },
    code: { unique: false },
    subCode: { unique: false },
  } as const

  override readonly encode = Project.encode

  /** Assign a color to each new project */
  override add(project: Project) {
    return super.add(
      new Project({
        ...project,
        color: this.codeColor(project.code),
      }),
    )
  }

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

  /** Returns a color that is guaranteed to be (a) unique to this project code and (b) stable as more projects are added */
  private codeColor = (code: string) => {
    const uniqueCodes = [
      ...new Set(
        $(this.all())
          .sort(by("timestamp")) // as new project codes are added they get
          .map(p => p.code),
      ),
    ]

    const index = uniqueCodes.indexOf(code)

    return colors[index % colors.length]
  }
}

export const makeFullCode = (code: string, subCode?: string) =>
  subCode ? `${code}: ${subCode}` : code

export class ProvidedProjects extends Context.Tag("ProvidedProjects")<
  ProvidedProjects,
  ProjectCollection
>() {}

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

export const colors = [
  ...colorNames.map(name => tailwindColors[name][500]),
  ...colorNames.map(name => tailwindColors[name][300]),
  ...colorNames.map(name => tailwindColors[name][800]),
]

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
