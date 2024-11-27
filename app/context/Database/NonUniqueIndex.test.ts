import { Effect as E, Either } from "effect"
import { LocalDate } from "@js-joda/core"
import { createId } from "@paralleldrive/cuid2"
import { getSunday } from "lib/getSunday"
import { assert, describe, expect, it } from "vitest"
import { NonUniqueIndex } from "./NonUniqueIndex"

const $ = E.runSync

describe("NonUniqueIndex", () => {
  class Done {
    id: string
    date: LocalDate
    constructor(
      public userName: string,
      public content: string,
      date: string,
    ) {
      this.id = createId()
      this.date = LocalDate.parse(date)
    }
  }

  const setup = () => {
    const dones: Done[] = [
      // week of 2024-11-03
      new Done("Alice", "abc", "2024-11-04"),
      new Done("Alice", "def", "2024-11-04"),
      new Done("Alice", "qrs", "2024-11-05"),
      new Done("Alice", "xyz", "2024-11-06"),
      new Done("Bob", "ddd", "2024-11-04"),
      new Done("Bob", "eee", "2024-11-04"),
      new Done("Bob", "cba", "2024-11-05"),
      new Done("Bob", "fed", "2024-11-06"),

      // week of 2024-11-10
      new Done("Alice", "aaa", "2024-11-12"),
      new Done("Alice", "bbb", "2024-11-13"),
      new Done("Alice", "ccc", "2024-11-13"),
      new Done("Bob", "srq", "2024-11-12"),
      new Done("Bob", "zyx", "2024-11-13"),
      new Done("Bob", "fff", "2024-11-13"),
    ]
    const index = new NonUniqueIndex(dones, "userName")
    return { dones, index }
  }

  describe("constructor", () => {
    it("builds an index", () => {
      const { index } = setup()
      expect($(index.all())).toHaveLength(14)
    })
  })

  describe("keys", () => {
    it("returns all keys in the index", () => {
      const { index } = setup()
      expect($(index.keys())).toEqual(["Alice", "Bob"])
    })
  })

  describe("find", () => {
    it("groups with the same key", () => {
      const { index } = setup()
      expect($(index.find("Alice"))).toHaveLength(7)
    })

    it("returns an empty array if the key is not found", () => {
      const { index } = setup()
      expect($(index.find("Charlie"))).toEqual([])
    })

    it("accepts a function to return a key", () => {
      const { dones } = setup()
      const index = new NonUniqueIndex(dones, item => item.userName)
      expect($(index.find("Alice"))).toHaveLength(7)
    })

    it("indexes dones by week", () => {
      const { dones } = setup()
      const byWeek = (done: Done) => getSunday(done.date).toString()
      const index = new NonUniqueIndex(dones, byWeek)
      expect($(index.keys())).toEqual(["2024-11-03", "2024-11-10"])
      expect($(index.find("2024-11-03"))).toHaveLength(8)
      expect($(index.find("2024-11-10"))).toHaveLength(6)
    })
  })

  describe("add", () => {
    it("adds an item to the index", () => {
      const { index } = setup()
      $(index.add(new Done("Charlie", "asdf", "2024-11-12")))
      expect($(index.find("Charlie"))).toHaveLength(1)
    })

    it("adds an item with an existing key to the index", () => {
      const { index } = setup()
      $(index.add(new Done("Alice", "zzz", "2024-11-13")))
      expect($(index.find("Alice"))).toHaveLength(8)
    })
  })

  describe("update", () => {
    it("updates an item in the index", () => {
      const { index } = setup()
      const firstDone = () => $(index.all())[0]
      const result = $(index.update({ ...firstDone(), content: "zzz" }))
      expect(firstDone().content).toBe("zzz")
    })

    it("fails if the item is not found", () => {
      const { index } = setup()
      const done = new Done("Charlie", "asdf", "2024-11-12")

      const result = index.update(done).pipe(E.either, E.runSync)
      assert(Either.isLeft(result))
      expect(result.left.message).toBe('An item with `userName` equal to "Charlie" wasn\'t found')
    })
  })

  describe("destroy", () => {
    it("removes an item from the index", () => {
      const { index } = setup()

      const done = $(index.all())[0]
      $(index.destroy(done))
      expect($(index.all())).toHaveLength(13)
    })

    it("fails if the item is not found", () => {
      const { index } = setup()
      const done = new Done("Charlie", "asdf", "2024-11-12")

      const result = index.destroy(done).pipe(E.either, E.runSync)
      assert(Either.isLeft(result))
      expect(result.left.message).toBe('An item with `userName` equal to "Charlie" wasn\'t found')
    })
  })

  describe("destroyAll", () => {
    it("removes all items from the index", () => {
      const { index } = setup()
      $(index.destroyAll())
      expect($(index.all())).toHaveLength(0)
    })
  })
})
