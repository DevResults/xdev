import { E } from "lib/Effect"
import { alphanumeric, endWord, startWord } from "lib/regex"
import { ProvidedProjects } from "schema/ProjectCollection"
import {
  buildRegExp,
  capture,
  choiceOf,
  oneOrMore,
  optional,
  whitespace,
  zeroOrMore,
} from "ts-regex-builder"
import { BaseError } from "../BaseError"

export const parseProject = (input: string) =>
  E.gen(function* () {
    const projects = yield* ProvidedProjects
    const projectCodeRegex = buildRegExp(
      [
        startWord,
        capture(
          [
            "#",
            capture(
              [
                oneOrMore(choiceOf(alphanumeric)), // code
                optional([":", zeroOrMore(whitespace), oneOrMore(alphanumeric)]), // subCode
              ],
              { name: "code" }, // code doesn't include the #
            ),
          ],
          { name: "text" }, // text includes the #
        ),
        endWord,
      ],
      { ignoreCase: true, multiline: true, global: true },
    )
    const matches = [...input.matchAll(projectCodeRegex)]
    const results = matches.map(match => match.groups as { text: string; code: string })

    // Input must contain exactly one project code
    if (results.length > 1) return yield* E.fail(new MultipleProjectsError({ input }))
    if (results.length === 0) return yield* E.fail(new NoProjectError({ input }))

    const { code, text } = results[0]
    const project = yield* projects.findByCode(code)
    return { project, text }
  })

export class MultipleProjectsError //
  extends BaseError<{ input: string }>("parseProject/MultipleProjects")
{
  constructor(context: { input: string }) {
    super(`An entry can only have one project code.`, context)
  }
}

export class NoProjectError //
  extends BaseError<{ input: string }>("parseProject/NoProject")
{
  constructor(context: { input: string }) {
    super(`An entry must include a project code`, context)
  }
}
