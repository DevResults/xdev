import type { StringKeyOf } from "./types"

/** Indexes an array of objects where there may be multiple items per key. */
export class NonUniqueIndex<Item extends { id: string }> {
  private index = {} as Record<string, Item[]>
  private readonly getKey: (item: Item) => string

  constructor(
    /** The array or object containing the items to index */
    items: Record<string, Item> | Item[],
    /** The name of the field to index on, e.g. 'id' or 'userName' OR a function that gets a key from an item */
    key: StringKeyOf<Item> | ((item: Item) => string),
  ) {
    // Coerce items to an array
    const itemArray = Array.isArray(items) ? items : Object.values(items)

    // Create key accessor function
    this.getKey =
      typeof key === "string" ?
        (item: Item) => item[key] as string //
      : key

    // Build index
    this.index = itemArray.reduce<Record<string, Item[]>>((acc, item) => {
      const key = this.getKey(item)
      const existingItems = acc[key] || []
      return { ...acc, [key]: [...existingItems, item] }
    }, {})
  }

  /** Returns all items in the index */
  all() {
    return Object.values(this.index).flat()
  }

  /** Returns all keys in the index */
  keys() {
    return Object.keys(this.index)
  }

  /** Finds items by key. If none found, returns an empty array. */
  find(key: string) {
    return this.index[key] ?? []
  }

  /** Adds a new item. */
  add(itemToAdd: Item) {
    const key = this.getKey(itemToAdd)
    const existingItems = this.find(key)
    this.index = {
      ...this.index,
      [key]: [...existingItems, itemToAdd],
    }
  }

  /** Updates an existing item. */
  update(itemToUpdate: Item) {
    const key = this.getKey(itemToUpdate)
    const existingItems = this.find(key)
    const existingItem = existingItems.find(i => i.id === itemToUpdate.id)
    if (existingItem === undefined) throw new Error(`The given item is not found in the index`)
    this.index = {
      ...this.index,
      [key]: existingItems.map(item => (item.id === itemToUpdate.id ? itemToUpdate : item)),
    }
  }

  /** Removes an item from the index */
  destroy(itemToDestroy: Item) {
    const key = this.getKey(itemToDestroy)
    const existingItems = this.find(key)
    const existingItem = existingItems.find(item => item.id === itemToDestroy.id)
    if (existingItem === undefined) throw new Error(`The given item is not found in the index`)
    this.index = {
      ...this.index,
      [key]: existingItems.filter(item => item.id !== itemToDestroy.id),
    }
  }

  /** Removes all items from the index */
  destroyAll() {
    this.index = {}
  }
}
