/* eslint-disable @typescript-eslint/member-ordering */
import type { ChangeFn } from "@automerge/automerge"
import { NO_OP } from "lib/constants"
import { E, type Types } from "lib/Effect"
import type { Root, RootEncoded } from "schema/Root"
import type { KeyNotFoundError } from "./Errors"
import { NonUniqueIndex, UniqueIndex } from "./Indexes"
import type { Accessor, CollectionItem, EncodedItemOf, IdOf, ItemOf, StringKeyOf } from "./types"

/**
 * A collection of items, indexed by id and optionally by other fields.
 *
 * Implementations of this class must specify
 * - a name that corresponds to a property on the root document, for example "contacts" or
 *   "doneEntries"
 * - how the collection should be indexed (in addition to the unique index automatically created on
 *   the `id` field)
 * - an encoding function for persistence
 *
 * @example
 * ```ts
 * export class ContactCollection<T extends Contact | ExtendedContact = Contact | ExtendedContact> //
 *   extends Collection<"contacts", T>
 * {
 *   override readonly name = "contacts" as const
 *
 *   override readonly indexes = {
 *     userName: { unique: true },
 *   } as const // <- important!
 *
 *   override readonly encode = Contact.encode
 * }
 *```
 *
 * NOTE: The `as const` assertion for the index spec is required; without it you'll get type errors
 * when calling `findBy` with an index name.
 *
 */
export abstract class Collection<
  Name extends keyof Root & keyof RootEncoded = keyof Root & keyof RootEncoded,
  Item extends ItemOf<Name> = ItemOf<Name>,
> {
  // The primary index, on `id`
  index: UniqueIndex<Item>

  // Additional indexes as specified by the subclass in this.indexes
  uniqueIndexes: Record<string, UniqueIndex<Item>> = {}
  nonUniqueIndexes: Record<string, NonUniqueIndex<Item>> = {}

  // MUST OVERRIDE

  /**
   * Name of the collection. Must match a property on the root document, for example "contacts" or
   * "doneEntries". Must be provided by the subclass.
   */
  abstract readonly name: Name

  /**
   * Indexes to create on the collection. Must be provided by the subclass.
   */
  abstract readonly indexes: IndexSpecs<Item>

  /**
   * A function for encoding this collection's items for persistence. Must be provided by the
   * subclass.
   */
  abstract readonly encode: (item: Item) => EncodedItemOf<Name>

  constructor(
    /** The initial items to populate the collection with  */
    items: Item[] | Record<string, Item> = [],

    /**
     * The automerge-repo change function returned by useDoc<Root>.
     * (this can be omitted for purely in-memory usage, for example in testing.)
     */
    private readonly change: (fn: ChangeFn<RootEncoded>) => void = NO_OP,
  ) {
    // Build the primary index
    this.index = new UniqueIndex(items, "id" as StringKeyOf<Item>)
  }

  // NON-EFFECTFUL (SYNC) API FOR USE BY APPLICATION

  /** Returns all items in the collection. */
  all() {
    return E.runSync(this.effect_all())
  }

  /** Finds an item by its ID. */
  find(id: string) {
    return E.runSync(this.effect_find(id))
  }

  /**
   * Finds an item or items using an index.
   * - If the index is unique (first overload), returns a single item, and throws if none is found.
   * - If the index is non-unique (second overload), returns an array zero or more of items.
   *
   * @example `contactCollection.findBy("userName", "alice")` // returns one contact
   * @example `contactCollection.findBy("company", "DevResults")` // returns an array of contacts
   */
  findBy(...args: Parameters<typeof this.effect_findBy>) {
    return E.runSync(this.effect_findBy(...args))
  }

  /** Adds an item to the collection */
  add(arg: Item | Item[]) {
    return E.runSync(this.effect_add(arg))
  }

  /** Updates an item given an object containing its ID and one or more updated properties. */
  update(item: { id: IdOf<Item> } & Partial<Item>) {
    E.runSync(this.effect_update(item))
  }

  /** Removes an item from a collection, given its ID. */
  destroy(id: IdOf<Item>) {
    E.runSync(this.effect_destroy(id))
  }

  /** Removes all items from the collection. */
  destroyAll() {
    E.runSync(this.effect_destroyAll())
  }

  // EFFECTFUL API FOR USE WITHIN DATA LAYER

  public effect = {
    all: this.effect_all.bind(this),
    find: this.effect_find.bind(this),
    findBy: this.effect_findBy.bind(this),
    add: this.effect_add.bind(this),
    update: this.effect_update.bind(this),
    destroy: this.effect_destroy.bind(this),
    destroyAll: this.effect_destroyAll.bind(this),
  }

  // PRIVATE

  /** Returns all items in the collection. Returns an effect. */
  private effect_all() {
    return this.index.all()
  }

  /** Finds an item by its ID. Returns an effect. */
  private effect_find(id: string) {
    return this.index.find(id)
  }

  /**
   * Finds an item or items using an index.
   * - If the index is unique (first overload), returns a single item, and throws if none is found.
   * - If the index is non-unique (second overload), returns an array zero or more of items.
   *
   * @example `contactCollection.findBy("userName", "alice")` // returns one contact
   * @example `contactCollection.findBy("company", "DevResults")` // returns an array of contacts
   *
   * Returns an effect.
   */
  private effect_findBy<IndexName extends UniqueIndexName<this>>(
    indexName: IndexName,
    value: any,
  ): E.Effect<never, KeyNotFoundError> | E.Effect<Item>

  private effect_findBy<IndexName extends NonUniqueIndexName<this>>(
    indexName: IndexName,
    value: any,
  ): E.Effect<Item[]>

  private effect_findBy<IndexName extends AnyIndexName<this>>(indexName: IndexName, value: any) {
    const index = this.getIndex(indexName)
    return index.find(String(value))
  }

  /** Adds an item to the collection. Returns an effect. */
  private effect_add(arg: Item | Item[]) {
    const items = Array.isArray(arg) ? arg : [arg]

    return E.gen(this, function* () {
      // add each item to all indexes
      for (const index of this.allIndexes) {
        yield* index.add(items)
      }

      // update automerge-repo
      for (const item of items) {
        this.change((root: Types.Mutable<RootEncoded>) => {
          const rootElement = root[this.name]
          rootElement[item.id] = this.encode(item)
        })
      }

      return arg
    })
  }

  /** Updates an item given an object containing its ID and one or more updated properties. Returns an effect. */
  private effect_update(item: { id: IdOf<Item> } & Partial<Item>) {
    return E.gen(this, function* () {
      const prevValue = yield* this.effect_find(item.id)
      const newValue: Item = { ...prevValue, ...item }

      // update the item in all indexes
      for (const index of this.allIndexes) {
        yield* index.update(newValue)
      }

      // update automerge-repo
      this.change(root => {
        const rootElement = root[this.name]
        rootElement[newValue.id] = this.encode(newValue)
      })

      return newValue
    })
  }

  /** Removes an item from a collection, given its ID. Returns an effect. */
  private effect_destroy(id: IdOf<Item>) {
    return E.gen(this, function* () {
      const item = yield* this.effect_find(id)

      // remove the item from all indexes
      for (const index of this.allIndexes) {
        yield* index.destroy(item)
      }

      // update automerge-repo
      this.change(root => {
        const rootElement = root[this.name]
        delete rootElement[id]
      })
    })
  }

  /** Removes all items from the collection. Returns an effect. */
  private effect_destroyAll() {
    return E.gen(this, function* () {
      // remove all items from all indexes
      for (const index of this.allIndexes) {
        yield* index.destroyAll()
      }

      // update automerge-repo
      this.change(root => {
        root[this.name] = {}
      })
    })
  }

  /** Returns an array containing all indexes in the collection */
  private get allIndexes() {
    return [
      this.index,
      ...Object.values(this.uniqueIndexes),
      ...Object.values(this.nonUniqueIndexes),
    ]
  }

  /** Returns an index by name, creating it if it doesn't exist. */
  protected getIndex<IndexName extends AnyIndexName<this>>(name: IndexName) {
    const { unique, accessor } = this.indexes[name]
    const key = accessor ?? (name as string as StringKeyOf<Item>)
    const indexes = unique ? this.uniqueIndexes : this.nonUniqueIndexes

    // create the index on demand
    if (!(name in indexes)) {
      const items = E.runSync(this.effect_all())
      const index =
        unique ?
          new UniqueIndex(items, key, name) //
        : new NonUniqueIndex(items, key, name)
      indexes[name] = index
    }

    return indexes[name]
  }
}

/**
 * Indexes are specified as a map of index names to specs. If no accessor is provided, the index
 * name is the field to index.
 *
 * @example
 * ```ts
 *   override readonly indexes = {
 *    email: { unique: true }, // email addresses must be unique
 *    department: { unique: false }, // multiple contacts can work for the same department
 *    yearHired: { unique: false, accessor: contact => contact.dateHired.getFullYear() },
 *  } as const // <- important!
 * ```
 */
export type IndexSpecs<Item extends CollectionItem> = {
  /** K must match a field in Item unless an accessor is provided */
  [K in string]: {
    /** A unique index matches a key to a single value. A non-unique index matches a key to multiple values. */
    unique: boolean
    accessor?: Accessor<Item>
  }
}

/**
 * These helpers give us type safety when using indexes: for example * `contactCollection.findBy("pizza", "asdf")`
 * will throw a type error since "pizza" is not a valide index name.
 */
export type IndexName<C extends Collection<any, any>, IsUnique extends boolean> = {
  [K in keyof C["indexes"]]: C["indexes"][K] extends { unique: IsUnique } ?
    K & string //
  : never
}[keyof C["indexes"]]

export type AnyIndexName<C extends Collection<any, any>> = IndexName<C, true | false>
export type UniqueIndexName<C extends Collection<any, any>> = IndexName<C, true>
export type NonUniqueIndexName<C extends Collection<any, any>> = IndexName<C, false>
