import type { ChangeFn } from "@automerge/automerge"
import type { RootEncoded } from "schema/Root"
import { NonUniqueIndex } from "./NonUniqueIndex"
import type { IdOf, StringKeyOf } from "./types"
import { UniqueIndex } from "./UniqueIndex"

/** A collection of items, indexed by id and optionally by other fields. */
export abstract class Collection<Item extends { id: string }> {
  /**
   * When extending Collection, specify how it should be indexed.
   * A unique index will automatically be created on the `id` field.
   *
   * @example
   * ```ts
   * class ContactsCollection extends Collection<Contact> {
   *  readonly indexes = [
   *   { field: "userName" },
   *   { name: "email", accessor: item => `${item.userName}@devresults.com` },
   *   { name: "yearHired", accessor: item => item.hireDate.getFullYear().toString(), nonUnique: true },
   * ] as const
   *```
   *
   * NOTE: The `as const` assertion is very important; without it you'll get type errors when
   * calling `findBy` with an index name.
   */
  abstract readonly indexes: IndexSpecs<Item>

  protected change: (fn: ChangeFn<RootEncoded>) => void

  // The primary index, on `id`
  protected index: UniqueIndex<Item>

  // Additional indexes as specified by the subclass in this.indexes
  protected uniqueIndexes: Record<string, UniqueIndex<Item>> = {}
  protected nonUniqueIndexes: Record<string, NonUniqueIndex<Item>> = {}

  constructor(
    items: Item[] | Record<string, Item>,
    change: (fn: ChangeFn<RootEncoded>) => RootEncoded,
  ) {
    // Build the primary index, on `id`
    this.index = new UniqueIndex(items, "id")
    this.change = change
  }

  all() {
    return this.index.all()
  }

  find(id: string) {
    return this.index.find(id)
  }

  /**
   * Finds an item or items using an index.
   * - If the index is unique, returns a single item, and throws if none is found.
   * @example: `contactCollection.findBy("userName", "alice")` // returns one contact
   * - If the index is non-unique, returns an array zero or more of items.
   * @example: `contactCollection.findBy("company", "DevResults")` // returns an array of contacts
   */
  findBy<IndexName extends AnyIndexName<this>>(indexName: IndexName, value: string) {
    const index = this.getIndex(indexName) // the index is created on demand
    return index.find(value)
  }

  // ??
  add(item: Item) {
    // add the item to all indexes
    for (const index of this.allIndexes) index.add(item)
    return item
  }

  /** Updates an item given an object containing its ID and one or more updated properties */
  update(item: { id: IdOf<Item> } & Partial<Item>) {
    const prevValue = this.find(item.id)
    const newValue: Item = { ...prevValue, ...item }
    for (const index of this.allIndexes) index.update(newValue)
    return newValue
  }

  /** Removes an item from a collection, given its ID */
  destroy(id: IdOf<Item>) {
    const item = this.find(id)
    for (const index of this.allIndexes) index.destroy(item)
  }

  /** Removes all items from the collection */
  destroyAll() {
    for (const index of this.allIndexes) index.destroyAll()
  }

  private get allIndexes() {
    return [
      this.index,
      ...Object.values(this.uniqueIndexes),
      ...Object.values(this.nonUniqueIndexes),
    ]
  }

  private getIndex<IndexName extends AnyIndexName<this>>(name: IndexName) {
    const indexSpec = this.indexes[name]
    const key = indexSpec.accessor ?? (name as string as StringKeyOf<Item>)
    const indexes = indexSpec.unique ? this.uniqueIndexes : this.nonUniqueIndexes

    // create the index on demand
    if (!(name in indexes)) {
      indexes[name] =
        indexSpec.unique ?
          new UniqueIndex(this.all(), key) //
        : new NonUniqueIndex(this.all(), key)
    }

    return indexes[name]
  }
}

export type Accessor<Item> = (item: Item) => string

export type IndexSpecs<Item> = {
  [K in string]: {
    unique: boolean
    accessor?: Accessor<Item>
  }
}

export type IndexName<C extends Collection<any>, IsUnique extends boolean> = {
  [K in keyof C["indexes"]]: C["indexes"][K] extends { unique: IsUnique } ?
    K & string //
  : never
}[keyof C["indexes"]]

export type AnyIndexName<C extends Collection<any>> = IndexName<C, boolean>
export type UniqueIndexName<C extends Collection<any>> = IndexName<C, true>
export type NonUniqueIndexName<C extends Collection<any>> = IndexName<C, false>
