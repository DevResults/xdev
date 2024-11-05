import { clients } from "data/clients"
import { contacts } from "data/contacts"
import { projects } from "data/projects"
import { Effect as E, pipe } from "effect"
import { Clients, ClientsProvider } from "schema/Client"
import { Contacts, ContactsProvider } from "schema/Contact"
import { Projects, ProjectsProvider } from "schema/Project"
import { describe, expect, test } from "vitest"
import { csvToTimeEntries } from "../csvToTimeEntries"

describe("csvToTimeEntries", () => {
  const TestProjects = new ProjectsProvider(projects)
  const TestClients = new ClientsProvider(clients)
  const TestContacts = new ContactsProvider(contacts)

  const decode = (csv: string) =>
    pipe(
      csv,
      csvToTimeEntries,
      E.provideService(Contacts, TestContacts),
      E.provideService(Projects, TestProjects),
      E.provideService(Clients, TestClients),
      E.runSync,
    )

  test("parses properly formed csv data", () => {
    const csv = `
brent,2024-05-30,1.50,Overhead,,Work on xdev hours tracking
brent,2024-05-30,2.25,Out,,Out
brent,2024-05-30,1,Support: Ongoing,aba,
`

    const actual = decode(csv)
    expect(actual).toHaveLength(3)

    const [entry1, entry2, entry3] = actual

    expect(entry1.contactId).toEqual("brent")
    expect(entry1.date.toString()).toEqual("2024-05-30")
    expect(entry1.duration).toEqual(90)
    expect(entry1.project.id).toEqual("047")
    expect(entry1.client).toEqual(undefined)
    expect(entry1.description).toEqual("Work on xdev hours tracking")

    expect(entry2.duration).toEqual(135)

    expect(entry3.client!.id).toEqual("001")
  })
})
