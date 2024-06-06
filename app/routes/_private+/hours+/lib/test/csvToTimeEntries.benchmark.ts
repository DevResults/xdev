import { describe, expect, test } from "vitest"
// import * as CLIENTS from "../../../../../data/csv/actual-clients.csv?url"
import { CLIENTS } from "../../../../../data/clients"
import { CONTACTS } from "../../../../../data/contacts"
import { PROJECTS } from "../../../../../data/projects"
import hoursCsv from "../../../../../data/csv/actual-hours.csv?raw"
import { csvToTimeEntries } from "../csvToTimeEntries"

describe("csvToTimeEntries", () => {
  const hoursData = hoursCsv

  // TODO: Parse actual client and project csv files

  test("parses properly formed csv data", () => {
    const actual = csvToTimeEntries(hoursData, {
      clients: CLIENTS,
      contacts: CONTACTS,
      projects: PROJECTS,
      omitErrorEntries: true,
    })
    expect(actual).toHaveLength(20_995)
  })
})
