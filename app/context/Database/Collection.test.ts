import { LocalDate } from "@js-joda/core"
import { createId } from "@paralleldrive/cuid2"
import { getSunday } from "lib/getSunday"
import { describe, expect, it } from "vitest"
import {
  Collection,
  type AnyIndexName,
  type NonUniqueIndexName,
  type UniqueIndexName,
} from "./Collection"

describe("Collection", () => {
  type DoneId = string & { readonly DoneId: unique symbol }
  class Done {
    id: DoneId
    date: LocalDate
    constructor(
      public userName: string,
      public content: string,
      date: string,
    ) {
      this.id = createId() as DoneId
      this.date = LocalDate.parse(date)
    }
  }

  class DoneCollection extends Collection<Done> {
    override readonly indexes = {
      userName: {
        unique: false,
      },
      week: {
        unique: false,
        accessor: ({ date }: Done) => getSunday(date).toString(),
      },
    } as const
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

    const collection = new DoneCollection(dones)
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
      const items = collection.findBy("userName", "Alice")
      expect(items).toHaveLength(7)
    })

    it("finds an item using an accessor function", () => {
      const { collection } = setup()
      const items = collection.findBy("week", "2024-11-03")
      expect(items).toHaveLength(8)
    })
  })

  describe("types", () => {
    it("UniqueIndexName and NonUniqueIndexName types", () => {
      type Something = {
        id: string
        email: string
        status: string
        category: string
      }

      class SomeCollection extends Collection<Something> {
        override readonly indexes = {
          email: {
            unique: true,
            accessor: (item: Something) => item.email,
          },
          status: { unique: false },
          category: { unique: false },
        } as const
      }

      type UniqueName = UniqueIndexName<SomeCollection>
      type NonUniqueName = NonUniqueIndexName<SomeCollection>
      type AnyName = AnyIndexName<SomeCollection>

      // @ts-expect-error ❌ not a valid index name
      const _anyErr: AnyName = "pizza"

      // @ts-expect-error ❌ not a unique index name
      const _uniqueErr: UniqueName = "status"

      // @ts-expect-error ❌ not a non-unique index name
      const _nonUniqueErr: NonUniqueName = "email"

      // ✅
      const _any1: AnyName = "email"
      const _any2: AnyName = "status"
      const _any3: AnyName = "category"

      const _unique: UniqueName = "email"

      const _nonUnique1: NonUniqueName = "status"
      const _nonUnique2: NonUniqueName = "category"
    })
  })
})
