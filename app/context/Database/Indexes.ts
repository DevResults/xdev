import { Effect as E } from "effect"
import { KeyExistsError, KeyNotFoundError } from "./Errors"
import { normalizeKey } from "./normalizeKey"
import type { Accessor, CollectionItem, StringKeyOf } from "./types"

/** Indexes an array of objects. */
export abstract class BaseIndex<Item extends CollectionItem> {
  abstract readonly unique: boolean

  private readonly accessor: Accessor<Item>
  private readonly items: Item[]
  private _index: Record<string, Item[]> | undefined = undefined

  constructor(
    items: Record<string, Item> | Item[],
    keyOrAccessor: StringKeyOf<Item> | Accessor<Item>,
    public readonly name: string = typeof keyOrAccessor === "string" ?
      keyOrAccessor //
    : keyOrAccessor.name,
  ) {
    this.items = Array.isArray(items) ? items : Object.values(items)
    this.accessor = (item: Item) => {
      const key =
        typeof keyOrAccessor === "string" ? (item[keyOrAccessor] as string) : keyOrAccessor(item)
      return normalizeKey(key)
    }
  }

  protected get index() {
    if (this._index === undefined) {
      // build index on demand
      this._index = this.items.reduce<Record<string, Item[]>>((acc, item) => {
        const key = this.accessor(item)
        const existingItems = acc[key] || []

        if (this.unique && existingItems.length > 0)
          throw new Error(`Duplicate key '${key}' found while building index`)

        return { ...acc, [key]: [...existingItems, item] }
      }, {})
    }

    return this._index
  }

  protected set index(value: Record<string, Item[]>) {
    this._index = value
  }

  /** Returns all items in the index */
  all() {
    return E.succeed(Object.values(this.index).flat())
  }

  /** Returns all keys in the index */
  keys() {
    return E.succeed(Object.keys(this.index))
  }

  /** Adds a new item. For unique indexes, throws an error if an item with the same key already exists. */
  add(itemToAdd: Item) {
    const key = this.accessor(itemToAdd)
    const existingItems = this.index[key] ?? []

    if (this.unique && existingItems.length > 0)
      return E.fail(new KeyExistsError({ field: this.name, value: key }))

    this.index = {
      ...this.index,
      [key]: [...existingItems, itemToAdd],
    }

    return E.succeed(itemToAdd)
  }

  /** Updates an existing item. Throws an error if there is not an existing item. */
  update(item: Item) {
    const _this = this
    return E.gen(function* () {
      const key = _this.accessor(item)
      const items = [yield* _this.find(key)].flat() as Item[]
      const matchingItem = items.find(i => i.id === item.id)
      if (!matchingItem)
        return yield* E.fail(new KeyNotFoundError({ field: _this.name, value: key }))

      _this.index = {
        ..._this.index,
        [key]: items.map(i => (i.id === item.id ? item : i)),
      }
    })
  }

  /** Removes an item from the index */
  destroy(item: Item) {
    const _this = this
    return E.gen(function* () {
      const key = _this.accessor(item)
      const items = [yield* _this.find(key)].flat() as Item[]
      const matchingItem = items.find(i => i.id === item.id)
      if (!matchingItem)
        return yield* E.fail(new KeyNotFoundError({ field: _this.name, value: key }))

      _this.index = {
        ..._this.index,
        [key]: items.filter(i => i.id !== item.id),
      }
    })
  }

  /** Removes all items from the index */
  destroyAll() {
    const _this = this
    return E.gen(function* () {
      _this.index = {}
    })
  }

  /** Finds an item by key. Must be overriden by subclass. */
  abstract find(key: string): E.Effect<Item, KeyNotFoundError> | E.Effect<Item[]>
}

// These are implemented as separate classes because it's the only way I can get TypeScript to
// identify the correct return type for `find` (`Item` vs `Item[]`)

export class UniqueIndex<Item extends CollectionItem> extends BaseIndex<Item> {
  readonly unique = true as const

  find(key: string) {
    const normalizedKey = normalizeKey(key)
    const result = this.index[normalizedKey]
    if (!result?.length) return E.fail(new KeyNotFoundError({ field: this.name, value: key }))

    return E.succeed(result[0])
  }
}

export class NonUniqueIndex<Item extends CollectionItem> extends BaseIndex<Item> {
  readonly unique = false as const

  find(key: string) {
    const normalizedKey = normalizeKey(key)
    return E.succeed(this.index[normalizedKey] ?? [])
  }
}
