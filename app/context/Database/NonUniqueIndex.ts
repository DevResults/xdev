import type { StringKeyOf } from "./DatabaseContextProvider"

/** Indexes an array of objects where there may be multiple items per key. */
export class NonUniqueIndex<Item extends { id: string }> {
  private index = {} as Record<string, Item[]>
  private readonly keyFn: (item: Item) => string

  constructor(
    /** The name of the field to index on, e.g. 'id' or 'userName' OR a function that gets a key from an item */
    key: StringKeyOf<Item> | ((item: Item) => string),
    /** The array of items to index */
    items: Item[],
  ) {
    this.keyFn =
      typeof key === "string" ?
        (item: Item) => item[key] as string //
      : key
    this.index = items.reduce<Record<string, Item[]>>((acc, item) => {
      const key = this.keyFn(item)
      const existingItems = acc[key] || []
      return { ...acc, [key]: [...existingItems, item] }
    }, {})
  }

  /** Returns all items in the index */
  all() {
    return Object.values(this.index).flat()
  }

  /** Finds items by key. If none found, returns an empty array. */
  find(key: string) {
    return this.index[key] ?? []
  }

  /** Adds a new item. */
  add(itemToAdd: Item) {
    const key = this.keyFn(itemToAdd)
    const existingItems = this.find(key)
    this.index = {
      ...this.index,
      [key]: [...existingItems, itemToAdd],
    }
  }

  /** Updates an existing item. */
  update(itemToUpdate: Item) {
    const key = this.keyFn(itemToUpdate)
    const existingItems = this.find(key)
    const existingItem = existingItems.find(i => i.id === itemToUpdate.id)
    if (existingItem === undefined) throw new Error(`The given item does not exist in the index`)
    this.index = {
      ...this.index,
      [key]: existingItems.map(item => (item.id === itemToUpdate.id ? itemToUpdate : item)),
    }
  }

  /** Removes an item from the index */
  destroy(itemToDestroy: Item) {
    const key = this.keyFn(itemToDestroy)
    const existingItems = this.find(key)
    const existingItem = existingItems.find(item => item.id === itemToDestroy.id)
    if (existingItem === undefined) throw new Error(`The given item does not exist in the index`)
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
