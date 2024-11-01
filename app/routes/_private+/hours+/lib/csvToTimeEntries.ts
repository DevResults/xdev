/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable require-yield */
import { parse } from "csv-parse/sync"
import type { TimeEntry, TimeEntryEncoded } from "schema/TimeEntry"
import { type Contact } from "types/types"
import { Client } from "schema/Client"
import { Project } from "schema/Project"
import { Schema as S } from "@effect/schema"
import { Effect as E } from "effect"

export const csvToTimeEntries = (csvData: string) =>
  E.gen(function* (_) {
    const options = {
      columns: ["userName", "date", "duration", "project", "client", "description"],
      skip_empty_lines: true,
      relax_column_count: true,
      rtrim: true,
      ltrim: true,
    }

    const { userName, date, duration, project, client, description } = parse(csvData, options)

    const user = 
    return [] as TimeEntry[]
  })

export function cxsvToTimeEntries(csvData: string, options: Params) {
  const { clients, contacts, projects, failOnUnknownContacts, omitErrorEntries } = options
  const userLookup = {
    usersByName: new Map<string, string>(contacts.map(c => [c.firstName.toLowerCase(), c.userId])),
    getId(userName: string) {
      return this.usersByName.get(userName.toLowerCase())!
    },
  }

  const parseOptions = {
    columns: ["userName", "date", "duration", "project", "client", "description"],
    skip_empty_lines: true,
    relax_column_count: true, // we provide our own column mismatch errors
    rtrim: true,
    ltrim: true,
  }

  const parsed = parse(csvData, parseOptions) as ParsedRow[]

  return parsed.map(({ userName, date, duration, project, client, description }: ParsedRow) => {
    const userId = userLookup.getId(userName)
    const timeEntry: TimeEntryEncoded = {
      userId,
      date,
      duration,
      project,
      client,
      description,
    }
    return timeEntry
  })

  // return parsed
  //   .map((d, i) => {
  //     const line = i + 1
  //     // check userId
  //     const userId = userLookup.getId(d.userId)
  //     if (typeof userId === "string") {
  //       d.userId = userId
  //     } else if (failOnUnknownContacts) {
  //       return new Error(`[Line ${line}] Invalid user: ${d.userId}. ${userId?.message}}`)
  //     } else {
  //       d.userId = UNKNOWN
  //     }

  //     // check date
  //     try {
  //       d.date = LocalDate.parse(d.date as unknown as string)
  //     } catch {
  //       return new Error(`[Line ${line}] Invalid date: ${d.date as unknown as string}`)
  //     }

  //     // check duration
  //     if (!d.durationMins) return new Error(`[Line ${line}] Empty duration`)
  //     // convert decimal hours into minutes (e.g. 1.5h -> 90m)
  //     const hours = Math.floor(d.durationMins) * 60
  //     const mins = (d.durationMins % 1) * 60
  //     d.durationMins = mins + hours

  //     // check client if one was provided
  //     if (d.clientId) {
  //       const clientId = clientLookup.getId(d.clientId)
  //       if (typeof clientId === "string") {
  //         d.clientId = clientId
  //       } else {
  //         return new Error(`[Line ${line}] ${clientId?.message}`)
  //       }
  //     }

  //     // check project
  //     const project = projectLookup.getId(d.projectId)
  //     if (project instanceof Error) {
  //       return new Error(`[Line ${line}] ${project?.message}`)
  //     }

  //     d.projectId = project!.id
  //     if (project!.requiresClient && !d.clientId) {
  //       return new Error(
  //         `[Line ${line}] Project "${project!.code}" requires a client but none was provided`,
  //       )
  //     }

  //     // barf if the record is too long
  //     if (d.rest) {
  //       return new Error(
  //         `[Line ${line}] Too many fields... make sure you quote descriptions with commas`,
  //       )
  //     }

  //     return d
  //   })
  //   .filter(d => {
  //     if (d instanceof Error) {
  //       return !omitErrorEntries
  //     }

  //     return !failOnUnknownContacts || d.userId !== UNKNOWN
  //   })
}
