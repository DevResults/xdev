/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Schema as S } from "@effect/schema"
import { LocalDate } from "@js-joda/core"
import { clients } from "data/clients"
import { projects } from "data/projects"
import { Effect as E, pipe } from "effect"
import { $ } from "lib/Effect"
import { ClientCollection, ProvidedClients } from "schema/ClientCollection"
import { parseTimeEntry } from "schema/parse/parseTimeEntry"
import { ProjectCollection, ProvidedProjects } from "schema/ProjectCollection"
import { describe, expect, it } from "vitest"
import type { ContactId } from "../Contact"
import { TimeEntry, type TimeEntryEncoded } from "../TimeEntry"

describe("TimeEntry", () => {
  const TestProjects = new ProjectCollection(projects)
  const TestClients = new ClientCollection(clients)

  const parse = (input: string) =>
    pipe(
      input,
      input => ({ contactId: "1234" as ContactId, date: LocalDate.parse(`2024-06-10`), input }), // this stuff is provided by the app when an entry is made
      parseTimeEntry,
      E.provideService(ProvidedProjects, TestProjects),
      E.provideService(ProvidedClients, TestClients),
      $,
    )

  const encode = (decoded: TimeEntry) =>
    pipe(
      decoded,
      S.encode(TimeEntry),
      E.provideService(ProvidedProjects, TestProjects),
      E.provideService(ProvidedClients, TestClients),
      $,
    )

  const decode = (encoded: TimeEntryEncoded) =>
    pipe(
      encoded,
      S.decode(TimeEntry),
      E.provideService(ProvidedProjects, TestProjects),
      E.provideService(ProvidedClients, TestClients),
      $,
    )

  it("parses a TimeEntry", () => {
    const timeEntry = parse("1h #Support: Ongoing @ABA update geography")

    expect(timeEntry).toEqual({
      id: expect.any(String),
      contactId: expect.any(String),
      date: LocalDate.parse("2024-06-10"), // hydrated LocalDate
      input: "1h #Support: Ongoing @ABA update geography",
      project: {
        // hydrated project
        id: expect.any(String),
        code: "Support",
        subCode: "Ongoing",
        description: "Includes engineering support to individual clients (but not bug fixing)",
        requiresClient: false,
        timestamp: expect.any(Date),
      },
      client: {
        // hydrated client
        id: expect.any(String),
        code: "aba",
        timestamp: expect.any(Date),
      },
      description: "update geography",
      duration: 60,
      timestamp: expect.any(Date),
    })
  })

  it("encodes a TimeEntry", () => {
    const timeEntry = parse("1h #Support: Ongoing @ABA update geography")

    const encoded = encode(timeEntry)

    expect(encoded).toEqual({
      id: timeEntry.id,
      contactId: expect.any(String),
      date: "2024-06-10", // string
      project: expect.any(String), // projectId
      client: expect.any(String), // clientId
      duration: 60,
      description: "update geography",
      input: "1h #Support: Ongoing @ABA update geography",
      timestamp: timeEntry.timestamp.getTime(), // number (unix timestamp)
    })
  })

  it("decodes a TimeEntry", () => {
    const timeEntry = parse("1h #Support: Ongoing @ABA update geography")
    const encoded = encode(timeEntry)
    const decoded = decode(encoded)
    expect(decoded).toEqual(timeEntry)
  })
})
