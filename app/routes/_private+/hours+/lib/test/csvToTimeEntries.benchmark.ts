import { contacts } from "data/contacts"
import clientsCsv from "data/csv/actual-clients.csv?raw"
import hoursCsv from "data/csv/actual-hours.csv?raw"
import projectsCsv from "data/csv/actual-projects.csv?raw"
import { Effect as E, pipe } from "effect"
import { ClientsProvider, Clients } from "schema/Client"
import { ContactsProvider, Contacts } from "schema/Contact"
import { ProjectsProvider, Projects } from "schema/Project"
import { bench, describe, expect } from "vitest"
import { csvToClients } from "../csvToClients"
import { csvToProjects } from "../csvToProjects"
import { csvToTimeEntries } from "../csvToTimeEntries"

describe("csvToTimeEntries", () => {
  const clients = csvToClients(clientsCsv)
  const projects = csvToProjects(projectsCsv)

  const TestProjects = new ProjectsProvider(projects)
  const TestClients = new ClientsProvider(clients)
  const TestContacts = new ContactsProvider(contacts)

  bench(
    "parses properly formed csv data",
    () => {
      const decode = (csv: string) =>
        pipe(
          csv,
          csvToTimeEntries,
          E.provideService(Contacts, TestContacts),
          E.provideService(Projects, TestProjects),
          E.provideService(Clients, TestClients),
          E.runSync,
        )

      const [errors, values] = decode(hoursCsv)
      expect(actual).toHaveLength(36_114)
    },
    { iterations: 1 },
  )
})
