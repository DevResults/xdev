import type { TimeEntry } from "types/types"
import { assert, describe, expect, test } from "vitest"
import { timeEntryParser } from "../timeEntryParser"

describe("timeEntryParser", () => {
  type TestCase = {
    label?: string
    input: string
    expected?: Partial<Omit<TimeEntry, "timestamp">>
  }

  describe("invalid cases", () => {
    const invalidCases: TestCase[] = [
      { label: "empty string", input: "" },
      { label: "only client tag", input: "@aba" },
      { label: "multiple projects", input: "#business: proposals #overhead 2.25 @aba" },
      { label: "project that should be a client", input: "#proposals" },
      { label: "two projects", input: "@globalwaterpartnership #proposals #overhead" },
      { label: "client, no project", input: "@INL" },
      { label: "client, description, no project", input: "@globalwaterpartnership description" },
      { label: "negative duration", input: "#overhead -:45" },
      { label: "duration too long", input: "#overhead 12:01," },
      { label: "duration too long (in minutes)", input: "#overhead 721min" },
      { label: "multiple durations", input: "#overhead 1.01 25min" },
      { label: "decimal minutes", input: "#overhead, 1.25min" },
    ]

    for (const { input, label = input } of invalidCases) {
      test(label, () => {
        expect(timeEntryParser(input)).toBeUndefined()
      })
    }
  })

  describe("valid cases", () => {
    const validCases: TestCase[] = [
      {
        label: "project at the beginning",
        input: "#Business: Proposals @aba",
        expected: { durationMins: 1, projectId: "0001" },
      },
      {
        label: "project in the middle",
        input: "@aba #business: proposals",
        expected: { clientId: "0001", durationMins: 1, projectId: "0001" },
      },
      {
        label: "project at the end",
        input: "@aba #bUsInEsS: PrOpOsAlS",
        expected: { clientId: "0001", durationMins: 1, projectId: "0001" },
      },
      {
        label: "partial project",
        input: "#proposals @aba",
        expected: { clientId: "0001", durationMins: 1, projectId: "0001" },
      },
      {
        label: "client, project",
        input: "@inl #PROPOSALS",
        expected: { clientId: "0004", durationMins: 1, projectId: "0001" },
      },
      {
        label: "client in caps, project",
        input: "@INL #overhead",
        expected: { clientId: "0004", durationMins: 1, projectId: "0003" },
      },
      {
        label: "client in mixed case",
        input: "@GlobAlWateRPArtnerShip #overhead",
        expected: { clientId: "0005", durationMins: 1, projectId: "0003" },
      },
      {
        label: "client, project",
        input: "@inl #Business: Proposals",
        expected: { clientId: "0004", durationMins: 1, projectId: "0001" },
      },
      {
        label: "client, project in caps",
        input: "@INL #PROPOSALS",
        expected: { clientId: "0004", durationMins: 1, projectId: "0001" },
      },
      {
        label: "client, project in mixed case",
        input: "#oVerHead @GlobAlWateRPArtnerShip",
        expected: { clientId: "0005", durationMins: 1, projectId: "0003" },
      },
      {
        label: "client, partial project",
        input: "@inl #Proposals",
        expected: { clientId: "0004", durationMins: 1, projectId: "0001" },
      },
      {
        label: "client, partial project both in caps",
        input: "@INL #PROPOSALS",
        expected: { clientId: "0004", durationMins: 1, projectId: "0001" },
      },
      {
        label: "client, partial project in mixed case",
        input: "@GlobAlWateRPArtnerShip #PrOpOsAlS",
        expected: { clientId: "0005", durationMins: 1, projectId: "0001" },
      },
      { input: "#out 1.15", expected: { durationMins: 69 } },
      { input: "#out .25", expected: { durationMins: 15 } },
      { input: "#out 1h", expected: { durationMins: 60 } },
      { input: "#out 1h30", expected: { durationMins: 90 } },
      { input: "#out 1h", expected: { durationMins: 60 } },
      { input: "#out 1H", expected: { durationMins: 60 } },
      { input: "#out :45", expected: { durationMins: 45 } },
      { input: "#out 2:15", expected: { durationMins: 135 } },
      { input: "#out :45", expected: { durationMins: 45 } },
      { input: "#out 55min", expected: { durationMins: 55 } },
      { input: "#out 95MIN", expected: { durationMins: 95 } },
      { input: "#out 105mIn", expected: { durationMins: 105 } },
      { input: "#out 105MIN", expected: { durationMins: 105 } },
      { input: "#out 240m", expected: { durationMins: 240 } },
      { input: "#out 360M", expected: { durationMins: 360 } },
      { input: "#out 240m", expected: { durationMins: 240 } },
      {
        label: "project, no duration",
        input: "#Out",
        expected: { durationMins: 1, projectId: "0002" },
      },
      {
        label: "client, project, description",
        input: "@GlobAlWateRPArtnerShip #Proposals description",
        expected: {
          clientId: "0005",
          durationMins: 1,
          projectId: "0001",
          description: "description",
        },
      },
      {
        label: "client, project, duration, description",
        input: "@globalwaterpartnership #overhead 360M description",
        expected: {
          clientId: "0005",
          durationMins: 360,
          projectId: "0003",
          description: "description",
        },
      },
      {
        label: "project, duration",
        input: "#Out 1.25",
        expected: { durationMins: 75, projectId: "0002" },
      },
      {
        label: "project, duration, description",
        input: "#Out 3.25 description",
        expected: { durationMins: 195, projectId: "0002", description: "description" },
      },
      {
        label: "client, project, duration, description",
        input: "@globalwaterpartnership #proposals 360M description",
        expected: {
          clientId: "0005",
          durationMins: 360,
          projectId: "0001",
          description: "description",
        },
      },
      {
        label: "project, description",
        input: "#Out description",
        expected: { durationMins: 1, projectId: "0002", description: "description" },
      },
      {
        label: "non-contiguous description",
        input: "meeting @inl price justification #proposals 2:15",
        expected: { durationMins: 135, description: "meeting price justification" },
      },
      {
        label: "collapsed whitespace in description",
        input: "meeting @inl   price   justification #proposals 2:15  ",
        expected: { durationMins: 135, description: "meeting price justification" },
      },
    ]

    for (const { input, label = input, expected } of validCases) {
      test(label, () => {
        assert(expected !== undefined)

        const actual = timeEntryParser(input)
        assert(actual !== undefined)

        for (const _key in expected) {
          if (Object.hasOwn(expected, _key)) {
            const key = _key as keyof typeof expected
            expect(actual[key]).toStrictEqual(expected[key])
          }
        }
      })
    }
  })
})
