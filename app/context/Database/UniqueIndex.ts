import type { StringKeyOf } from "./DatabaseContextProvider"

/** Indexes an array of objects where there is only one item per key. */
export class UniqueIndex<Item> {
  private index = {} as Record<string, Item>
  private readonly keyFn: (item: Item) => string

  constructor(
    /** The name of the field to index on, e.g. 'id' or 'userName' OR a function that gets a key from an item */
    key: StringKeyOf<Item> | ((item: Item) => string),
    /** An array or object containing the items to be indexed */
    items: Record<string, Item> | Item[],
  ) {
    const itemArray = Array.isArray(items) ? items : Object.values(items)
    this.keyFn =
      typeof key === "string" ?
        (item: Item) => item[key] as string //
      : key
    this.index = itemArray.reduce<Record<string, Item>>((acc, item) => {
      const key = this.keyFn(item)
      if (acc[key]) throw new Error(`Duplicate key '${key}' found while building index`)
      return { ...acc, [key]: item }
    }, {})
  }

  /** Returns all items in the index */
  all() {
    return Object.values(this.index)
  }

  /** Finds an item by key */
  find(key: string) {
    if (!(key in this.index)) throw new Error(`Item with key '${key}' not found in index`)
    return this.index[key]
  }

  /** Adds a new item. Throws an error if an item with the same key already exists. */
  add(itemToAdd: Item) {
    const key = this.keyFn(itemToAdd)
    if (key in this.index) throw new Error(`Item with key '${key}' already exists in index`)
    this.index = {
      ...this.index,
      [key]: itemToAdd,
    }
  }

  /** Updates an existing item. Throws an error if there is not an existing item. */
  update(itemToUpdate: Item) {
    const key = this.keyFn(itemToUpdate)
    if (!(key in this.index)) throw new Error(`Item with key '${key}' does not exist in index`)
    this.index = {
      ...this.index,
      [key]: itemToUpdate,
    }
  }

  /** Removes an item from the index */
  destroy(itemToDestroy: Item) {
    const key = this.keyFn(itemToDestroy)
    const { [key]: existingItem, ...rest } = this.index
    if (!existingItem) throw new Error(`Item with key '${key}' does not exist in index`)
    this.index = rest
  }

  /** Removes all items from the index */
  destroyAll() {
    this.index = {}
  }
}
