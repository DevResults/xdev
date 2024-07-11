import { describe, expect, test } from "vitest"
import { type TimeEntry } from "types/types"
import { CLIENTS } from "../../../../../data/clients"
import { CONTACTS } from "../../../../../data/contacts"
import { PROJECTS } from "../../../../../data/projects"
import { csvToTimeEntries } from "../csvToTimeEntries"

describe("csvToTimeEntries", () => {
  test("parses properly formed csv data", () => {
    const csv = `
brent,2024-05-30,1.50,Overhead,,Work on xdev hours tracking
brent,2024-05-30,2.25,Out,,Out
`
    const actual = csvToTimeEntries(csv, {
      clients: CLIENTS,
      contacts: CONTACTS,
      projects: PROJECTS,
    })
    expect(actual).toHaveLength(2)
    const entry1 = actual[0] as TimeEntry
    expect(entry1.userId).toEqual("brent")
    expect(entry1.date.toString()).toEqual("2024-05-30")
    expect(entry1.durationMins).toEqual(90)
    expect(entry1.projectId).toEqual("0003")
    expect(entry1.clientId).toEqual("")
    expect(entry1.description).toEqual("Work on xdev hours tracking")
    const entry2 = actual[1] as TimeEntry
    expect(entry2.durationMins).toEqual(135)
  })
})
