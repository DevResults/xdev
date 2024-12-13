import { clients } from "data/clients"
import { Effect as E, pipe } from "effect"
import { runTestCases, type BaseTestCase } from "lib/runTestCases"
import { ClientCollection, ProvidedClients } from "schema/ClientCollection"
import { describe, expect } from "vitest"
import { parseClient } from "../parseClient"

describe("parseClient", () => {
  const TestClients = new ClientCollection(clients)
  runTestCases({
    testCases: [
      { input: "@aba @chemonics", error: "MultipleClients" },
      { input: "#out @aaba 1h", error: "KeyNotFound" },
      { input: "#out 1h", noClient: true },
      { input: "1h #Support: ongoing @aba", code: "aba", text: "@aba" },
      { input: "1h #Ongoing @chemonics", code: "chemonics", text: "@chemonics" },
    ] as TestCase[],
    decoder: (input: string) =>
      pipe(
        input, //
        parseClient,
        E.provideService(ProvidedClients, TestClients),
      ),
    validate(testCase, result) {
      if (result.client === undefined) {
        expect(testCase.noClient).toBe(true)
      } else {
        expect(testCase.noClient).not.toBe(true)
        expect(result.client.code).toEqual(testCase.code)
        expect(result.text).toEqual(testCase.text)
      }
    },
  })
})

type TestCase = BaseTestCase & {
  code?: string
  text?: string
  noClient?: boolean
}
