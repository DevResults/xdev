import { LocalDate } from "@js-joda/core"
import { bench } from "vitest"
import { CLIENTS } from "../../../../../data/clients"
import { CONTACTS } from "../../../../../data/contacts"
import { PROJECTS } from "../../../../../data/projects"
import { generateTimeEntries } from "../generateTimeEntries"

const doWork = (years: number) => {
  generateTimeEntries({
    clients: CLIENTS,
    userIds: CONTACTS.map(d => d.userId),
    projects: PROJECTS,
    startDate: LocalDate.now(),
    weekCount: 52 * years,
  })
}

bench("1 year", async () => doWork(1))
bench("5 years", async () => doWork(5))
bench("10 years", async () => doWork(10))
bench("20 years", async () => doWork(20))
