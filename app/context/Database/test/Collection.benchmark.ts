import { LocalDate } from "@js-joda/core"
import { clients } from "data/clients"
import { contacts } from "data/contacts"
import { projects } from "data/projects"
import { E } from "lib/Effect"
import { generateTimeEntries } from "lib/generateTimeEntries"
import { TimeEntryCollection } from "schema/TimeEntryCollection"
import { bench, describe } from "vitest"

const addEntries = (weekCount: number) => {
  const entries = generateTimeEntries({
    clients,
    contacts,
    projects,
    startDate: LocalDate.now(),
    weekCount,
  })

  const collection = new TimeEntryCollection([])
  E.runSync(collection.effect.add(entries))
}

describe("collection.add()", () => {
  bench("1 week", async () => addEntries(1))
  bench("5 weeks", async () => addEntries(5))
  bench("10 weeks", async () => addEntries(10))
  // bench("50 weeks", async () => addEntries(50))
})

// describe("collection.all()", () => {})
