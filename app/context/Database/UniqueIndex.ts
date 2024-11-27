import { Effect as E } from "effect"
import { KeyExistsError, KeyNotFoundError } from "./Errors"
import type { Accessor, CollectionItem } from "./types"
import { normalizeKey } from "./normalizeKey"

/** Indexes an array of objects where there is only one item per key. */
export class UniqueIndex<Item extends CollectionItem> {
  private index = {} as Record<string, Item>
  private readonly getKey: Accessor<Item>
  private readonly name: string

  constructor(
    /** The array or object containing the items to index */
    items: Record<string, Item> | Item[],
    /** The name of the field to index on, e.g. 'id' or 'userName' OR a function that gets a key from an item */
    keyOrAccessor: string | ((item: Item) => string),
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
    this.index = itemArray.reduce<Record<string, Item>>((acc, item) => {
      const key = this.getKey(item)
      if (acc[key]) throw new Error(`Duplicate key '${key}' found while building index`)
      return { ...acc, [key]: item }
    }, {})
  }

  /** Returns all items in the index */
  all() {
    return E.succeed(Object.values(this.index))
  }

  /** Returns all keys in the index */
  keys() {
    return E.succeed(Object.keys(this.index))
  }

  /** Finds an item by key */
  find(key: string) {
    if (!(normalizeKey(key) in this.index))
      return E.fail(new KeyNotFoundError({ field: this.name, value: key }))
    return E.succeed(this.index[normalizeKey(key)])
  }

  /** Adds a new item. Throws an error if an item with the same key already exists. */
  add(itemToAdd: Item) {
    const key = this.getKey(itemToAdd)
    if (key in this.index) return E.fail(new KeyExistsError({ field: this.name, value: key }))
    this.index = {
      ...this.index,
      [key]: itemToAdd,
    }
    return E.succeed(itemToAdd)
  }

  /** Updates an existing item. Throws an error if there is not an existing item. */
  update(itemToUpdate: Item) {
    const _this = this
    return E.gen(function* () {
      const key = _this.getKey(itemToUpdate)
      if (!(key in _this.index))
        return yield* E.fail(new KeyNotFoundError({ field: _this.name, value: key }))
      _this.index = {
        ..._this.index,
        [key]: itemToUpdate,
      }
    })
  }

  /** Removes an item from the index */
  destroy(itemToDestroy: Item) {
    const _this = this
    return E.gen(function* () {
      const key = _this.getKey(itemToDestroy)
      const { [key]: existingItem, ...rest } = _this.index
      if (!existingItem)
        return yield* E.fail(new KeyNotFoundError({ field: _this.name, value: key }))
      _this.index = rest
      return yield* E.succeed(existingItem)
    })
  }

  /** Removes all items from the index */
  destroyAll() {
    const _this = this
    return E.gen(function* () {
      _this.index = {}
    })
  }
}
