import { E } from "lib/Effect"
import { BaseError } from "schema/BaseError"
import type { Project } from "schema/Project"
import { TimeEntry, type TimeEntryInput } from "../TimeEntry"
import { parseClient } from "./parseClient"
import { parseDuration } from "./parseDuration"
import { parseProject } from "./parseProject"

/**
 * Takes a string input like "1h #out doctor" and parses it into a TimeEntry object.
 */
export const parseTimeEntry = ({ input, contactId, date }: TimeEntryInput) =>
  E.gen(function* (_) {
    const { duration, text: durationText } = yield* _(parseDuration(input))
    const { project, text: projectText } = yield* _(parseProject(input))
    const { client, text: clientText = "" } = yield* _(parseClient(input))

    // Check if this project requires a client to be specified
    if (project.requiresClient && !client)
      return yield* E.fail(new ProjectRequiresClientError({ input, project }))

    // The description is the remaining text after we've removed the duration, project, and client
    const description = collapseWhitespace(
      input //
        .replace(durationText, "")
        .replace(projectText, "")
        .replace(clientText, ""),
    )

    return new TimeEntry({ contactId, date, duration, project, client, description, input })
  })

const collapseWhitespace = (s: string) => s.replaceAll(/\s+/g, " ").trim()

export class ProjectRequiresClientError //
  extends BaseError<{ input: string; project: Project }>("parseTimeEntry/ProjectRequiresClient")
{
  constructor(context: { input: string; project: Project }) {
    super(`For ${context.project.fullCode} entries, you need to specify a client`, context)
  }
}
