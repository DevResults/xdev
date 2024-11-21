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
      expect(index.all()).toEqual(items)
      expect(index.find("1")).toEqual({ id: "1", name: "Alice" })
    })

    it("throws an error if there are duplicate keys", () => {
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
      expect(index.keys()).toEqual(["1", "2"])
    })
  })

  describe("find", () => {
    it("finds an item by key", () => {
      const { index } = setup()
      expect(index.find("1")).toEqual({ id: "1", name: "Alice" })
    })

    it("throws an error if the key is not found", () => {
      const { index } = setup()
      expect(() => index.find("3")).toThrowError(`Item with key '3' not found in index`)
    })

    it("supports a simple key accessor", () => {
      const { items } = setup()
      const index = new UniqueIndex(items, item => item.id)
      expect(index.find("1")).toEqual({ id: "1", name: "Alice" })
    })
  })

  describe("add", () => {
    it("adds an item", () => {
      const { index } = setup()
      const newItem = { id: "3", name: "Charlie" }
      index.add(newItem)
      expect(index.find("3")).toEqual(newItem)
    })

    it("throws an error if the key already exists", () => {
      const { index } = setup()
      expect(() => index.add({ id: "1", name: "Bob" })).toThrowError(`already exists`)
    })
  })

  describe("update", () => {
    it("updates an item", () => {
      const { index } = setup()
      index.update({ id: "1", name: "Agnes" })
      expect(index.find("1")).toEqual({ id: "1", name: "Agnes" })
    })

    it("throws an error if the key does not exist", () => {
      const { index } = setup()
      expect(() => index.update({ id: "3", name: "Charlie" })).toThrowError(`not found`)
    })
  })

  describe("destroy", () => {
    it("removes an item", () => {
      const { index } = setup()
      index.destroy({ id: "1", name: "Alice" })
      expect(index.all()).toHaveLength(1)
    })

    it("throws an error if the key does not exist", () => {
      const { index } = setup()
      expect(() => index.destroy({ id: "3", name: "Charlie" })).toThrowError(`not found`)
    })
  })

  describe("destroyAll", () => {
    it("removes all items", () => {
      const { index } = setup()
      index.destroyAll()
      expect(index.all()).toEqual([])
    })
  })
})
