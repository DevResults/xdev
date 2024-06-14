import { describe, expect, test } from "vitest"
import { LocalDate } from "@js-joda/core"
import { CLIENTS } from "../../../../../data/clients"
import { CONTACTS } from "../../../../../data/contacts"
import { PROJECTS } from "../../../../../data/projects"
import { generateTimeEntries } from "../generateTimeEntries"

describe("generateTimeEntries", () => {
  test("generates 1 week of data for 1 user", () => {
    const entries = generateTimeEntries({
      clients: CLIENTS,
      userIds: CONTACTS.slice(0, 1).map(d => d.userId),
      projects: PROJECTS,
      startDate: LocalDate.now(),
      weekCount: 1,
    })
    const days = new Set(entries.map(d => d.date))
    expect(days).toHaveLength(5)
    const users = new Set(entries.map(d => d.userId))
    expect(users).toHaveLength(1)
    const totalHours = Math.ceil(entries.reduce((total, entry) => total + entry.durationMins, 0))
    expect(totalHours).toBeGreaterThanOrEqual(60 * 40 * 1 * 1)
  })

  test("generates 6 weeks of data for 5 users", () => {
    const entries = generateTimeEntries({
      clients: CLIENTS,
      userIds: CONTACTS.slice(0, 5).map(d => d.userId),
      projects: PROJECTS,
      startDate: LocalDate.now(),
      weekCount: 6,
    })
    const days = new Set(entries.map(d => d.date))
    expect(days).toHaveLength(30)
    const users = new Set(entries.map(d => d.userId))
    expect(users).toHaveLength(5)
    const totalMins = Math.ceil(entries.reduce((total, entry) => total + entry.durationMins, 0))
    expect(totalMins).toBeGreaterThanOrEqual(60 * 40 * 6 * 5)
  })

  test("generates 104 weeks of data for 10 users", () => {
    const entries = generateTimeEntries({
      clients: CLIENTS,
      userIds: CONTACTS.map(d => d.userId),
      projects: PROJECTS,
      startDate: LocalDate.now(),
      weekCount: 104,
    })
    const days = new Set(entries.map(d => d.date))
    expect(days).toHaveLength(520)
    const users = new Set(entries.map(d => d.userId))
    expect(users).toHaveLength(10)
    const totalMins = Math.ceil(entries.reduce((total, entry) => total + entry.durationMins, 0))
    expect(totalMins).toBeGreaterThanOrEqual(60 * 40 * 104 * 10)
  })
})
