import { Effect as E } from "effect"
import { KeyNotFoundError } from "./Errors"
import { normalizeKey } from "./normalizeKey"
import type { Accessor, CollectionItem, StringKeyOf } from "./types"

/** Indexes an array of objects where there may be multiple items per key. */
export class NonUniqueIndex<Item extends CollectionItem> {
  private index = {} as Record<string, Item[]>
  private readonly getKey: (item: Item) => string
  private readonly name: string

  constructor(
    /** The array or object containing the items to index */
    items: Record<string, Item> | Item[],

    /** The name of the field to index on, e.g. 'id' or 'userName' OR a function that gets a key from an item */
    keyOrAccessor: StringKeyOf<Item> | Accessor<Item>,
  ) {
    // Coerce items to an array
    const itemArray = Array.isArray(items) ? items : Object.values(items)

    // Create key accessor function
    this.getKey = (item: Item) => {
      const key =
        typeof keyOrAccessor === "string" ? (item[keyOrAccessor] as string) : keyOrAccessor(item)
      return normalizeKey(key)
    }

    this.name = typeof keyOrAccessor === "string" ? keyOrAccessor : keyOrAccessor.name

    // Build index
    this.index = itemArray.reduce<Record<string, Item[]>>((acc, item) => {
      const key = this.getKey(item)
      const existingItems = acc[key] || []
      return { ...acc, [key]: [...existingItems, item] }
    }, {})
  }

  /** Returns all items in the index */
  all() {
    return E.succeed(Object.values(this.index).flat())
  }

  /** Returns all keys in the index */
  keys() {
    return E.succeed(Object.keys(this.index))
  }

  /** Finds items by key. If none found, returns an empty array. */
  find(key: string) {
    return E.succeed(this.index[normalizeKey(key)] ?? [])
  }

  /** Adds a new item. */
  add(itemToAdd: Item) {
    const key = this.getKey(itemToAdd)
    const existingItems = this.index[key] ?? []
    this.index = {
      ...this.index,
      [key]: [...existingItems, itemToAdd],
    }
    return E.succeed(itemToAdd)
  }

  /** Updates an existing item. */
  update(itemToUpdate: Item) {
    const _this = this
    return E.gen(function* () {
      const key = _this.getKey(itemToUpdate)
      const existingItems = yield* _this.find(key)
      const existingItem = existingItems.find(i => i.id === itemToUpdate.id)
      if (existingItem === undefined)
        return yield* E.fail(new KeyNotFoundError({ field: _this.name, value: key }))
      _this.index = {
        ..._this.index,
        [key]: existingItems.map(item => (item.id === itemToUpdate.id ? itemToUpdate : item)),
      }
    })
  }

  /** Removes an item from the index */
  destroy(itemToDestroy: Item) {
    const collection = this
    return E.gen(function* () {
      const key = collection.getKey(itemToDestroy)
      const existingItems = yield* collection.find(key)
      const existingItem = existingItems.find(item => item.id === itemToDestroy.id)
      if (existingItem === undefined)
        return yield* E.fail(new KeyNotFoundError({ field: collection.name, value: key }))
      collection.index = {
        ...collection.index,
        [key]: existingItems.filter(item => item.id !== itemToDestroy.id),
      }
    })
  }

  /** Removes all items from the index */
  destroyAll() {
    const collection = this
    return E.gen(function* () {
      collection.index = {}
    })
  }
}
