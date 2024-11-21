import type { ChangeFn } from "@automerge/automerge"
import type { Mutable } from "effect/Types"
import type { Root, RootEncoded } from "schema/Root"
import { NonUniqueIndex } from "./NonUniqueIndex"
import type { IdOf, StringKeyOf } from "./types"
import { UniqueIndex } from "./UniqueIndex"

type ItemOf<K extends keyof RootEncoded> = {
  id: string
} & Root[K][keyof Root[K]]

type EncodedItemOf<K extends keyof RootEncoded> = {
  id: string
} & RootEncoded[K][keyof RootEncoded[K]]

/** A collection of items, indexed by id and optionally by other fields. */
export abstract class Collection<
  Name extends keyof Root & keyof RootEncoded = keyof Root & keyof RootEncoded,
  Item extends ItemOf<Name> = ItemOf<Name>,
  ItemEncoded extends EncodedItemOf<Name> = EncodedItemOf<Name>,
> {
  // The primary index, on `id`
  index: UniqueIndex<Item>

  // Additional indexes as specified by the subclass in this.indexes
  uniqueIndexes: Record<string, UniqueIndex<Item>> = {}
  nonUniqueIndexes: Record<string, NonUniqueIndex<Item>> = {}

  /**
   * Implementations of this class must specify how it should be indexed.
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

  /**
   * Implementations of this class must specify a name that corresponds to a property on the root
   * document, for example "contacts" or "doneEntries".
   */
  abstract readonly name: Name

  abstract readonly encode: (item: Item) => ItemEncoded

  constructor(
    /** the initial items to populate the collection with  */
    items: Item[] | Record<string, Item>,

    /** the automerge-repo change function returned by useDoc<Root> */
    private readonly change: (fn: ChangeFn<RootEncoded>) => void = NO_OP,
  ) {
    // Build the primary index, on `id`
    this.index = new UniqueIndex(items, "id")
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
  findBy<I extends UniqueIndexName<this>>(indexName: I, value: string): Item
  findBy<I extends NonUniqueIndexName<this>>(indexName: I, value: string): Item[]
  findBy<I extends AnyIndexName<this>>(indexName: I, value: string): Item | Item[] {
    const index = this.getIndex(indexName)
    return index.find(value)
  }

  /** Adds an item to the collection */
  add(item: Item) {
    // add the item to all indexes
    for (const index of this.allIndexes) index.add(item)

    // update automerge-repo
    this.change((root: Mutable<RootEncoded>) => {
      const rootElement = root[this.name]
      rootElement[item.id] = this.encode(item)
    })
    return item
  }

  /** Updates an item given an object containing its ID and one or more updated properties */
  update(item: { id: IdOf<Item> } & Partial<Item>) {
    const prevValue = this.find(item.id)
    const newValue: Item = { ...prevValue, ...item }

    // update the item in all indexes
    for (const index of this.allIndexes) index.update(newValue)

    // update automerge-repo
    this.change(root => {
      const rootElement = root[this.name]
      rootElement[newValue.id] = this.encode(newValue)
    })

    return newValue
  }

  /** Removes an item from a collection, given its ID */
  destroy(id: IdOf<Item>) {
    const item = this.find(id)

    // remove the item from all indexes
    for (const index of this.allIndexes) index.destroy(item)

    // update automerge-repo
    this.change(root => {
      const rootElement = root[this.name]
      delete rootElement[id]
    })
  }

  /** Removes all items from the collection */
  destroyAll() {
    // remove all items from all indexes
    for (const index of this.allIndexes) index.destroyAll()

    // update automerge-repo
    this.change(root => {
      root[this.name] = {}
    })
  }

  // PRIVATE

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
      const index =
        indexSpec.unique ?
          new UniqueIndex(this.all(), key) //
        : new NonUniqueIndex(this.all(), key)
      indexes[name] = index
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

export type IndexName<C extends Collection<any, any>, IsUnique extends boolean> = {
  [K in keyof C["indexes"]]: C["indexes"][K] extends { unique: IsUnique } ?
    K & string //
  : never
}[keyof C["indexes"]]

export type AnyIndexName<C extends Collection<any, any>> = IndexName<C, boolean>
export type UniqueIndexName<C extends Collection<any, any>> = IndexName<C, true>
export type NonUniqueIndexName<C extends Collection<any, any>> = IndexName<C, false>

const NO_OP = () => {}
