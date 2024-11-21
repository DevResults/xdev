import { LocalDate } from "@js-joda/core"
import type { ContactId } from "schema/Contact"
import { DoneEntriesCollection, DoneEntry } from "schema/DoneEntry"
import { describe, expect, it } from "vitest"

describe("Collection", () => {
  const setup = () => {
    const makeDone = (contactId: string, content: string, date: string) =>
      new DoneEntry({
        contactId: contactId as ContactId,
        content,
        date: LocalDate.parse(date),
      })

    const dones: DoneEntry[] = [
      // week of 2024-11-03
      makeDone("Alice", "abc", "2024-11-04"),
      makeDone("Alice", "def", "2024-11-04"),
      makeDone("Alice", "qrs", "2024-11-05"),
      makeDone("Alice", "xyz", "2024-11-06"),
      makeDone("Bob", "ddd", "2024-11-04"),
      makeDone("Bob", "eee", "2024-11-04"),
      makeDone("Bob", "cba", "2024-11-05"),
      makeDone("Bob", "fed", "2024-11-06"),

      // week of 2024-11-10
      makeDone("Alice", "aaa", "2024-11-12"),
      makeDone("Alice", "bbb", "2024-11-13"),
      makeDone("Alice", "ccc", "2024-11-13"),
      makeDone("Bob", "srq", "2024-11-12"),
      makeDone("Bob", "zyx", "2024-11-13"),
      makeDone("Bob", "fff", "2024-11-13"),
    ]

    const collection = new DoneEntriesCollection(dones, () => {})
    return { dones, collection }
  }

  describe("constructor", () => {
    it("instantiates the collection", () => {
      const { collection } = setup()
      expect(collection.all()).toHaveLength(14)
    })
  })

  describe("find", () => {
    it("finds an item by ID", () => {
      const { dones, collection } = setup()
      const { id } = dones[0]
      const item = collection.find(id)
      expect(item).toEqual(dones[0])
    })

    it("throws an error if an ID is not found", () => {
      const { collection } = setup()
      expect(() => collection.find("pizza")).toThrowError(`not found`)
    })

    it("finds an item by a non-unique indexed property", () => {
      const { collection } = setup()
      const items = collection.findBy("contactId", "Alice")
      expect(items).toHaveLength(7)
    })

    it("finds an item using an accessor function", () => {
      const { collection } = setup()
      const items = collection.findBy("week", "2024-11-03")
      expect(items).toHaveLength(8)
    })
  })
})
