/** Indexes an array of objects where there is only one item per key. */
export class UniqueIndex<Item extends Record<string, any>> {
  private index = {} as Record<string, Item>
  private readonly getKey: (item: Item) => string

  constructor(
    /** The array or object containing the items to index */
    items: Record<string, Item> | Item[],
    /** The name of the field to index on, e.g. 'id' or 'userName' OR a function that gets a key from an item */
    key: string | ((item: Item) => string),
  ) {
    // Coerce items to an array
    const itemArray = Array.isArray(items) ? items : Object.values(items)

    // Create key accessor function
    this.getKey = typeof key === "string" ? (item: Item) => item[key] as string : key

    // Build index
    this.index = itemArray.reduce<Record<string, Item>>((acc, item) => {
      const key = this.getKey(item)
      if (acc[key]) throw new Error(`Duplicate key '${key}' found while building index`)
      return { ...acc, [key]: item }
    }, {})
  }

  /** Returns all items in the index */
  all() {
    return Object.values(this.index)
  }

  /** Returns all keys in the index */
  keys() {
    return Object.keys(this.index)
  }

  /** Finds an item by key */
  find(key: string) {
    if (!(key in this.index)) throw new Error(`Item with key '${key}' not found in index`)
    return this.index[key]
  }

  /** Adds a new item. Throws an error if an item with the same key already exists. */
  add(itemToAdd: Item) {
    const key = this.getKey(itemToAdd)
    if (key in this.index) throw new Error(`Item with key '${key}' already exists in index`)
    this.index = {
      ...this.index,
      [key]: itemToAdd,
    }
  }

  /** Updates an existing item. Throws an error if there is not an existing item. */
  update(itemToUpdate: Item) {
    const key = this.getKey(itemToUpdate)
    if (!(key in this.index)) throw new Error(`Item with key '${key}' not found in index`)
    this.index = {
      ...this.index,
      [key]: itemToUpdate,
    }
  }

  /** Removes an item from the index */
  destroy(itemToDestroy: Item) {
    const key = this.getKey(itemToDestroy)
    const { [key]: existingItem, ...rest } = this.index
    if (!existingItem) throw new Error(`Item with key '${key}' not found in index`)
    this.index = rest
  }

  /** Removes all items from the index */
  destroyAll() {
    this.index = {}
  }
}
