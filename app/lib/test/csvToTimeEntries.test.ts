import { clients } from "data/clients"
import { contacts } from "data/contacts"
import actualHoursCsv from "data/csv/actual-hours.csv?raw"
import { projects } from "data/projects"
import { Effect as E, pipe } from "effect"
import { $ } from "lib/Effect"
import { ClientCollection, ProvidedClients } from "schema/Client"
import { ContactCollection, ProvidedContacts } from "schema/Contact"
import { ProjectsProvider, ProvidedProjects } from "schema/Project"
import type { TimeEntry } from "schema/TimeEntry"
import { describe, expect, test } from "vitest"
import { csvToTimeEntries } from "../csvToTimeEntries"

describe("csvToTimeEntries", () => {
  test("parses properly formed csv data", () => {
    const csv = `
herb,2024-05-30,1.50,Overhead,,Work on xdev hours tracking
brent,2024-05-30,2.25,Out,,Out
brent,2024-05-30,1,Support: Ongoing,aba,
`

    const [errors, entries] = testCsvToTimeEntries(csv)

    expect(errors).toHaveLength(0)

    expect(entries.map(e => strip(e))).toMatchInlineSnapshot(`
      [
        {
          "client": undefined,
          "contactId": "herb",
          "date": "2024-05-30",
          "description": "Work on xdev hours tracking",
          "duration": 90,
          "input": "",
          "project": Project {
            "code": "Overhead",
            "description": "General meetings, company process stuff, finance stuff, HR, onboarding, learning…",
            "id": "047",
            "requiresClient": false,
            "subCode": undefined,
          },
        },
        {
          "client": undefined,
          "contactId": "brent",
          "date": "2024-05-30",
          "description": "Out",
          "duration": 135,
          "input": "",
          "project": Project {
            "code": "Out",
            "description": undefined,
            "id": "046",
            "requiresClient": false,
            "subCode": undefined,
          },
        },
        {
          "client": Client {
            "code": "aba",
            "id": "001",
          },
          "contactId": "brent",
          "date": "2024-05-30",
          "description": "",
          "duration": 60,
          "input": "",
          "project": Project {
            "code": "Support",
            "description": "Includes engineering support to individual clients (but not bug fixing)",
            "id": "051",
            "requiresClient": false,
            "subCode": "Ongoing",
          },
        },
      ]
    `)
  })

  test("parses actual hours dataset", () => {
    const csv = actualHoursCsv.split("\n").slice(0, 5000).join("\n")
    const [errors, entries] = testCsvToTimeEntries(csv)

    expect(errors).toHaveLength(198)
    expect(entries).toHaveLength(4802)
    const firstError = errors[0]
    expect(firstError.message).toMatchInlineSnapshot(
      `
      "Couldn't parse CSV to TimeEntry in row {
        "userName": "Leslie",
        "date": "2022-04-15",
        "project": "Business: Outreach",
        "client": "crr",
        "description": "Meeting + followup with JP at CRR/DEI",
        "duration": 2
      }
      ClientProvider/CodeNotFound: The client code "crr" doesn't match a known client"
    `,
    )

    expect(strip(entries[0])).toMatchInlineSnapshot(`
      {
        "client": undefined,
        "contactId": "herb",
        "date": "2021-12-27",
        "description": "",
        "duration": 480,
        "input": "",
        "project": Project {
          "code": "Out",
          "description": undefined,
          "id": "046",
          "requiresClient": false,
          "subCode": undefined,
        },
      }
    `)
  })
})

const strip = (d: TimeEntry) => {
  const { id, timestamp, ...rest } = d // eslint-disable-line unused-imports/no-unused-vars
  return rest
}

export const testCsvToTimeEntries = (csvData: string) => {
  const TestProjects = new ProjectsProvider(projects)
  const TestClients = new ClientCollection(clients)
  const TestContacts = new ContactCollection(contacts)

  const decode = (csv: string) =>
    pipe(
      csv,
      csvToTimeEntries,
      E.provideService(ProvidedContacts, TestContacts),
      E.provideService(ProvidedProjects, TestProjects),
      E.provideService(ProvidedClients, TestClients),
      $,
    )

  return decode(csvData)
}
