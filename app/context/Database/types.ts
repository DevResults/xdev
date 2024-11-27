import type { Root, RootEncoded } from "schema/Root"

/** A CollectionItem is an object with an id */
export type CollectionItem = {
  [key: string]: any
  id: string
}

export type ItemOf<K extends keyof Root> = CollectionItem & Root[K][keyof Root[K]]

export type EncodedItemOf<K extends keyof RootEncoded> = CollectionItem &
  RootEncoded[K][keyof RootEncoded[K]]

/** Matches the name of any string-valued property of T */
export type StringKeyOf<Item extends CollectionItem> = {
  [K in keyof Item]: Item[K] extends string ? K & string : never
}[keyof Item]

/** Extracts the type of the id field from an item type */
export type IdOf<Item extends CollectionItem> = Item["id"]

/**
 * An accessor is a function that takes an item and returns a string value. Used to create indexes
 * on collections.
 */
export type Accessor<Item extends CollectionItem> = (item: Item) => string
