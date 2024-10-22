import { LocalDate } from "@js-joda/core"
import { parse } from "csv-parse/sync"
import { type Client, type Contact, type Project, type TimeEntry } from "types/types"

const UNKNOWN = "UNKNOWN"

type Params = {
  clients: Array<Pick<Client, "id" | "code">>
  contacts: Array<Pick<Contact, "userId" | "firstName">>
  projects: Array<Pick<Project, "id" | "code" | "requiresClient">>
  /** If `true`, return an Error for any rows that don't match a known user. If `false`, the `userId` will be set to `UNKNOWN` when a no match is found  */
  failOnUnknownContacts?: boolean
  /** If `true`, filter out any rows that result in an Error */
  omitErrorEntries?: boolean
}

export function csvToTimeEntries(csvData: string, options: Params) {
  const { clients, contacts, projects, failOnUnknownContacts, omitErrorEntries } = options
  const userLookup = {
    _map: new Map<string, string>(contacts.map(c => [c.firstName.toLowerCase(), c.userId])),
    getId(name: string) {
      if (this._map.has(name.toLowerCase())) {
        return this._map.get(name.toLowerCase())
      }

      return new Error(`Expected one of ${[...this._map.keys()].join(", ")}`)
    },
  }

  const projectLookup = {
    _map: new Map<string, Pick<Project, "id" | "code" | "requiresClient">>(
      projects.map(c => [c.code.toLowerCase(), c]),
    ),
    getId(name: string) {
      if (this._map.has(name.toLowerCase())) {
        return this._map.get(name.toLowerCase())
      }

      return new Error(`Unknown project code "${name}"`)
    },
  }

  const clientLookup = {
    _map: new Map<string, string>(clients.map(c => [c.code.toLowerCase(), c.id])),
    getId(name: string) {
      if (this._map.has(name.toLowerCase())) {
        return this._map.get(name.toLowerCase())
      }

      return new Error(`Unknown client code "${name}"`)
    },
  }

  const parsed = parse(csvData, {
    columns: ["userId", "date", "durationMins", "projectId", "clientId", "description", "rest"],
    skip_empty_lines: true,
    relax_column_count: true, // we provide our own column mismatch errors
    rtrim: true,
    ltrim: true,
  }) as Array<Omit<TimeEntry, "documentId"> & { rest: string }>

  return parsed
    .map((d, i) => {
      const line = i + 1
      // check userId
      const userId = userLookup.getId(d.userId)
      if (typeof userId === "string") {
        d.userId = userId
      } else if (failOnUnknownContacts) {
        return new Error(`[Line ${line}] Invalid user: ${d.userId}. ${userId?.message}}`)
      } else {
        d.userId = UNKNOWN
      }

      // check date
      try {
        d.date = LocalDate.parse(d.date as unknown as string)
      } catch {
        return new Error(`[Line ${line}] Invalid date: ${d.date as unknown as string}`)
      }

      // check duration
      if (!d.durationMins) return new Error(`[Line ${line}] Empty duration`)
      // convert decimal hours into minutes (e.g. 1.5h -> 90m)
      const hours = Math.floor(d.durationMins) * 60
      const mins = (d.durationMins % 1) * 60
      d.durationMins = mins + hours

      // check client if one was provided
      if (d.clientId) {
        const clientId = clientLookup.getId(d.clientId)
        if (typeof clientId === "string") {
          d.clientId = clientId
        } else {
          return new Error(`[Line ${line}] ${clientId?.message}`)
        }
      }

      // check project
      const project = projectLookup.getId(d.projectId)
      if (project instanceof Error) {
        return new Error(`[Line ${line}] ${project?.message}`)
      }

      d.projectId = project!.id
      if (project!.requiresClient && !d.clientId) {
        return new Error(
          `[Line ${line}] Project "${project!.code}" requires a client but none was provided`,
        )
      }

      // barf if the record is too long
      if (d.rest) {
        return new Error(
          `[Line ${line}] Too many fields... make sure you quote descriptions with commas`,
        )
      }

      return d
    })
    .filter(d => {
      if (d instanceof Error) {
        return !omitErrorEntries
      }

      return !failOnUnknownContacts || d.userId !== UNKNOWN
    })
}
