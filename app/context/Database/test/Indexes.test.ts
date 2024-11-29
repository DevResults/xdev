import { LocalDate } from "@js-joda/core"
import { Effect as E, Either } from "effect"
import { $ } from "lib/Effect"
import { getSunday } from "lib/getSunday"
import { createId } from "schema/Cuid"
import { assert, describe, expect, it } from "vitest"
import { NonUniqueIndex, UniqueIndex } from "../Indexes"

describe("UniqueIndex", () => {
  type Item = { id: string; name: string }

  const setup = () => {
    const items: Item[] = [
      { id: "1", name: "Alice" },
      { id: "2", name: "Bob" },
    ]
    const index = new UniqueIndex(items, "id")
    return { items, index }
  }

  describe("constructor", () => {
    it("builds an index", () => {
      const { index } = setup()
      expect($(index.keys())).toEqual(["1", "2"])
    })

    it("fails if there are duplicate keys", () => {
      const items: Item[] = [
        { id: "1", name: "Alice" },
        { id: "2", name: "Bob" },
        { id: "3", name: "Alice" },
      ]

      expect(() => {
        const index = new UniqueIndex(items, "name")
        const _ = $(index.all()) // index is built on demand, so this won't fail until we access it
      }).toThrowError(`Duplicate key 'alice' found while building index`)
    })
  })

  describe("keys", () => {
    it("returns all keys in the index", () => {
      const { index } = setup()
      expect($(index.keys())).toEqual(["1", "2"])
    })
  })

  describe("find", () => {
    it("finds an item by key", () => {
      const { index } = setup()
      const result = $(index.find("1"))
      expect(result).toEqual({ id: "1", name: "Alice" })
    })

    it("is case insensitive", () => {
      const { items } = setup()
      const index = new UniqueIndex(items, "name")
      const result = $(index.find("alice"))
      expect(result).toEqual({ id: "1", name: "Alice" })
    })

    it("fails if the key is not found", () => {
      const { index } = setup()
      const result = index.find("3").pipe(E.either, $)
      expect(Either.isLeft(result)).toBe(true)
    })

    it("supports a simple key accessor", () => {
      const { items } = setup()
      const index = new UniqueIndex(items, item => item.id)
      expect($(index.find("1"))).toEqual({ id: "1", name: "Alice" })
    })
  })

  describe("add", () => {
    it("adds an item", () => {
      const { index } = setup()
      const newItem = { id: "3", name: "Charlie" }
      index.add(newItem)
      expect($(index.find("3"))).toEqual(newItem)
    })

    it("fails if the key already exists", () => {
      const { index } = setup()
      const result = index.add({ id: "1", name: "Bob" }).pipe(E.either, $)
      expect(Either.isLeft(result)).toBe(true)
    })
  })

  describe("update", () => {
    it("updates an item", () => {
      const { index } = setup()
      $(index.update({ id: "1", name: "Agnes" }))
      expect($(index.find("1"))).toEqual({ id: "1", name: "Agnes" })
    })

    it("fails if the key does not exist", () => {
      const { index } = setup()
      const result = index.update({ id: "3", name: "Charlie" }).pipe(E.either, $)
      expect(Either.isLeft(result)).toBe(true)
    })
  })

  describe("destroy", () => {
    it("removes an item", () => {
      const { index } = setup()
      $(index.destroy({ id: "1", name: "Alice" }))
      expect($(index.all())).toHaveLength(1)
    })

    it("fails if the key does not exist", () => {
      const { index } = setup()
      const result = index.destroy({ id: "3", name: "Charlie" }).pipe(E.either, $)
      expect(Either.isLeft(result)).toBe(true)
    })
  })

  describe("destroyAll", () => {
    it("removes all items", () => {
      const { index } = setup()
      $(index.destroyAll())
      expect($(index.all())).toEqual([])
    })
  })
})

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
      expect($(index.keys())).toEqual(["alice", "bob"])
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
      $(index.update({ ...firstDone(), content: "zzz" }))
      expect(firstDone().content).toBe("zzz")
    })

    it("fails if the item is not found", () => {
      const { index } = setup()
      const done = new Done("Charlie", "asdf", "2024-11-12")

      const result = index.update(done).pipe(E.either, $)
      assert(Either.isLeft(result))
      expect(result.left.message).toBe('An item with `userName` equal to "charlie" wasn\'t found')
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

      const result = index.destroy(done).pipe(E.either, $)
      assert(Either.isLeft(result))
      expect(result.left.message).toBe('An item with `userName` equal to "charlie" wasn\'t found')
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
