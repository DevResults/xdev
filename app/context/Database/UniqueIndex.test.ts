import { Effect as E, Either } from "effect"
import { $ } from "lib/Effect"
import { describe, expect, it } from "vitest"
import { UniqueIndex } from "./UniqueIndex"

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
      const { items, index } = setup()
      expect($(index.all())).toEqual(items)
      expect($(index.find("1"))).toEqual({ id: "1", name: "Alice" })
    })

    it("fails if there are duplicate keys", () => {
      const items: Item[] = [
        { id: "1", name: "Alice" },
        { id: "2", name: "Bob" },
        { id: "3", name: "Alice" },
      ]
      expect(() => new UniqueIndex(items, "name")).toThrowError(
        `Duplicate key 'Alice' found while building index`,
      )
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
      const result = index.find("3").pipe(E.either, E.runSync)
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
      const result = index.add({ id: "1", name: "Bob" }).pipe(E.either, E.runSync)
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
      const result = index.update({ id: "3", name: "Charlie" }).pipe(E.either, E.runSync)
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
      const result = index.destroy({ id: "3", name: "Charlie" }).pipe(E.either, E.runSync)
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
