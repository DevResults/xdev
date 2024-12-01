import { clients } from "data/clients"
import { Effect as E, pipe } from "effect"
import { describe, expect } from "vitest"
import { ProvidedClients, ClientCollection } from "../Client"
import { parseClient } from "../parse/parseClient"
import { runTestCases, type BaseTestCase } from "../../lib/runTestCases"

describe("parseClient", () => {
  const TestClients = new ClientCollection(clients)
  runTestCases({
    testCases: [
      { input: "@aba @chemonics", error: "MultipleClients" },
      { input: "#out @aaba 1h", error: "KeyNotFound" },
      { input: "#out 1h", noClient: true },
      { input: "1h #Support: ongoing @aba", id: "001", text: "@aba" },
      { input: "1h #Ongoing @chemonics", id: "012", text: "@chemonics" },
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
        expect(result.client.id).toEqual(testCase.id)
        expect(result.text).toEqual(testCase.text)
      }
    },
  })
})

type TestCase = BaseTestCase & {
  id?: string
  text?: string
  noClient?: boolean
}
