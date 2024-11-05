// import { bench, describe, expect } from "vitest"
// import { users } from "../../../../../data/contacts"
// import clientsCsv from "../../../../../data/csv/actual-clients.csv?raw"
// import projectsCsv from "../../../../../data/csv/actual-projects.csv?raw"
// import hoursCsv from "../../../../../data/csv/actual-hours.csv?raw"
// import { csvToClients } from "../csvToClients"
// import { csvToProjects } from "../csvToProjects"
// import { csvToTimeEntries } from "../csvToTimeEntries"
// import { type Client, type Project } from "../../../../../types/types"

// describe("csvToTimeEntries", () => {
//   const clients: Array<Omit<Client, "timestamp">> = []
//   const clientData = csvToClients(clientsCsv)
//   for (const [index, x] of clientData.entries()) {
//     if (x instanceof Error) continue
//     clients.push({
//       id: index.toString(),
//       code: x.code,
//     })
//   }

//   const projects: Array<Omit<Project, "timestamp">> = []
//   const projectData = csvToProjects(projectsCsv)
//   for (const [index, x] of projectData.entries()) {
//     if (x instanceof Error) continue
//     projects.push({
//       id: index.toString(),
//       code: x.code,
//       requiresClient: x.requiresClient ?? false,
//     })
//   }

//   const hoursData = hoursCsv

//   bench(
//     "parses properly formed csv data",
//     () => {
//       const actual = csvToTimeEntries(hoursData, {
//         clients,
//         contacts: users,
//         projects,
//         omitErrorEntries: true,
//       })
//       expect(actual).toHaveLength(36_114)
//     },
//     { iterations: 1 },
//   )
// })
