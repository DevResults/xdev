import { LocalDate } from "@js-joda/core"
import { contacts } from "data/contacts"
import { E, Either } from "lib/Effect"
import { generateDones } from "lib/generateDones"
import { Contact } from "schema/Contact"
import { DoneEntry } from "schema/DoneEntry"
import { DoneEntryCollection } from "schema/DoneEntryCollection"
import { describe, expect, it } from "vitest"

describe("Collection", () => {
  const alice = new Contact({
    userName: "alice",
    firstName: "Alice",
    lastName: "McAllister",
    avatarUrl: "",
  })
  const bob = new Contact({
    userName: "bob",
    firstName: "Bob",
    lastName: "Bobola",
    avatarUrl: "",
  })

  const setup = () => {
    const makeDone = ({ id }: Contact, content: string, date: string) =>
      new DoneEntry({
        contactId: id,
        content,
        date: LocalDate.parse(date),
      })

    const dones: DoneEntry[] = [
      // week of 2024-11-03
      makeDone(alice, "abc", "2024-11-04"),
      makeDone(alice, "def", "2024-11-04"),
      makeDone(alice, "qrs", "2024-11-05"),
      makeDone(alice, "xyz", "2024-11-06"),
      makeDone(bob, "ddd", "2024-11-04"),
      makeDone(bob, "eee", "2024-11-04"),
      makeDone(bob, "cba", "2024-11-05"),
      makeDone(bob, "fed", "2024-11-06"),

      // week of 2024-11-10
      makeDone(alice, "aaa", "2024-11-12"),
      makeDone(alice, "bbb", "2024-11-13"),
      makeDone(alice, "ccc", "2024-11-13"),
      makeDone(bob, "srq", "2024-11-12"),
      makeDone(bob, "zyx", "2024-11-13"),
      makeDone(bob, "fff", "2024-11-13"),
    ]

    const collection = new DoneEntryCollection(dones, () => {})
    return { dones, collection }
  }

  describe("constructor", () => {
    it("instantiates the collection", () => {
      const { collection } = setup()
      expect(E.runSync(collection.effect.all())).toHaveLength(14)
    })
  })

  describe("find", () => {
    it("finds an item by ID", () => {
      const { dones, collection } = setup()
      const { id } = dones[0]
      const item = E.runSync(collection.effect.find(id))
      expect(item).toEqual(dones[0])
    })

    it("fails if an ID is not found", () => {
      const { collection } = setup()

      const result = collection.effect.find("pizza").pipe(E.either, E.runSync)
      expect(Either.isLeft(result)).toBe(true)
    })

    it("finds an item by a non-unique indexed property", () => {
      const { collection } = setup()
      const items = E.runSync(collection.effect.findBy("contactId", alice.id))
      expect(items).toHaveLength(7)
    })

    it("finds an item using an accessor function", () => {
      const { collection } = setup()
      const items = E.runSync(collection.effect.findBy("week", "2024-11-03"))
      expect(items).toHaveLength(8)
    })

    it("finds an item by year", () => {
      const { collection } = setup()
      const items = E.runSync(collection.effect.findBy("year", 2024))
      expect(items).toHaveLength(14)
    })
  })

  describe("add", () => {
    it("adds an item to the collection", () => {
      const { collection } = setup()
      const newDone = new DoneEntry({
        contactId: alice.id,
        content: "new",
        date: LocalDate.parse("2024-11-04"),
      })
      const result = E.runSync(collection.effect.add(newDone))
      expect(result).toBe(newDone)
      expect(E.runSync(collection.effect.all())).toHaveLength(15)
      expect(E.runSync(collection.effect.findBy("contactId", alice.id))).toHaveLength(8)
      expect(E.runSync(collection.effect.findBy("week", "2024-11-03"))).toHaveLength(9)
    })

    it("adds multiple items to the collection", () => {
      const { collection } = setup()
      expect(E.runSync(collection.effect.all())).toHaveLength(14)

      // generate a bunch of dones
      const dones = generateDones({
        today: LocalDate.parse("2024-11-09"),
        weeks: 1,
        productivity: 3,
        enthusiasm: 0.1,
        contacts,
      })
      const result = E.runSync(collection.effect.add(dones))
      expect(result).toBe(dones)
      expect(E.runSync(collection.effect.all())).toHaveLength(224)
    })
  })

  describe("update", () => {
    it("updates a string value", () => {
      const { collection } = setup()
      const dones = E.runSync(collection.effect.all())
      const item = dones[0]
      E.runSync(collection.effect.update({ ...item, content: "updated" }))
      const updated = E.runSync(collection.effect.find(item.id))
      expect(updated.content).toBe("updated")
    })

    it("updates a date value", () => {
      const { collection } = setup()
      const dones = E.runSync(collection.effect.all())
      const item = dones[0]
      E.runSync(collection.effect.update({ ...item, date: LocalDate.parse("2024-11-05") }))

      const updated = E.runSync(collection.effect.find(item.id))
      expect(updated.date.toString()).toBe("2024-11-05")
    })

    it("updates an array value", () => {
      const { collection } = setup()
      const dones = E.runSync(collection.effect.all())
      const item = dones[0]
      E.runSync(collection.effect.update({ ...item, likes: [bob] }))

      const updated = E.runSync(collection.effect.find(item.id))
      expect(updated.likes).toEqual([bob])
    })
  })

  describe("destroy", () => {
    it("removes an item from the collection", () => {
      const { collection } = setup()
      const dones = E.runSync(collection.effect.all())
      const item = dones[0]
      E.runSync(collection.effect.destroy(item.id))

      expect(E.runSync(collection.effect.all())).toHaveLength(13)
    })
  })

  describe("destroyAll", () => {
    it("removes all items from the collection", () => {
      const { collection } = setup()
      E.runSync(collection.effect.destroyAll())
      expect(E.runSync(collection.effect.all())).toHaveLength(0)
    })
  })
})
