import { describe, expect, it } from "vitest"
import { UniqueIndex } from "./UniqueIndex"

describe("UniqueIndex", () => {
  type Item = { id: string; name: string }

  describe("constructor", () => {
    it("should build an index", () => {
      const items: Item[] = [
        { id: "1", name: "Alice" },
        { id: "2", name: "Bob" },
      ]
      const index = new UniqueIndex<Item>("id", items)
      expect(index.all()).toEqual(items)
    })

    it("should throw an error if there are duplicate keys", () => {
      const items: Item[] = [
        { id: "1", name: "Alice" },
        { id: "2", name: "Alice" },
      ]
      expect(() => new UniqueIndex<Item>("name", items)).toThrowError(
        `Duplicate key 'Alice' found while building index`,
      )
    })
  })
})
