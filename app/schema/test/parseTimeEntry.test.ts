/* eslint-disable @typescript-eslint/no-unsafe-assignment */ // expect.any is `any`

import { LocalDate } from "@js-joda/core"
import { clients } from "data/clients"
import { projects } from "data/projects"
import { Effect as E, pipe } from "effect"
import { runTestCases, type BaseTestCase } from "lib/runTestCases"
import { ProjectCollection, ProvidedProjects } from "schema/ProjectCollection"
import { describe, expect } from "vitest"
import { ClientCollection, ProvidedClients } from "schema/ClientCollection"
import type { ContactId } from "../Contact"
import { parseTimeEntry } from "../parse/parseTimeEntry"

describe("parseTimeEntry", () => {
  const TestProjects = new ProjectCollection(projects)
  const TestClients = new ClientCollection(clients)

  const testCases = [
    // failure
    { input: "#Support: Ongoing @aba ", error: "NoDuration" },
    { input: "1h 30mn #Support: Ongoing @aba", error: "MultipleDurations" },
    { input: "1h", error: "NoProject" },
    { input: "1h #API", error: "AmbiguousCode" },
    { input: "1h #Out #Overhead", error: "MultipleProjects" },
    { input: "1h #Support: Ongoing @aba @chemonics", error: "MultipleClients" },
    { input: "1h #Support: Setup update geography", error: "ProjectRequiresClient" },

    // success
    {
      input: "#out 1:15",
      duration: 75,
      projectId: expect.any(String),
      description: "",
    },
    {
      input: "#out 1:15 doctor",
      duration: 75,
      projectId: expect.any(String),
      description: "doctor",
    },
    {
      input: "1h #Support: Ongoing @ABA update geography",
      duration: 60,
      projectId: expect.any(String),
      clientId: expect.any(String),
      description: "update geography",
    },
  ] as TestCase[]

  runTestCases({
    testCases,
    decoder: (input: string) =>
      pipe(
        input,
        input => ({ contactId: "1234" as ContactId, date: LocalDate.parse(`2021-01-01`), input }), // this stuff is provided by the app when an entry is made
        parseTimeEntry,
        E.provideService(ProvidedProjects, TestProjects),
        E.provideService(ProvidedClients, TestClients),
      ),
    validate(expected, actual) {
      expect(actual.id).toBeTypeOf("string")
      expect(actual.input).toEqual(expected.input)
      expect(actual.duration).toEqual(expected.duration)
      expect(actual.project.id).toEqual(expected.projectId)
      expect(actual.timestamp).toBeInstanceOf(Date)
      if (expected.clientId) expect(actual.client!.id).toEqual(expected.clientId)
      else expect(actual.client).toBeUndefined()
    },
  })
})

type TestCase = BaseTestCase & {
  duration?: number
  projectId?: string
  clientId?: string
  description?: string
}
