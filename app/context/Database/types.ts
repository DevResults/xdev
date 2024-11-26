/** Matches the name of any string-valued property of T */
export type StringKeyOf<Item> = {
  [K in keyof Item]: Item[K] extends string ? K & string : never
}[keyof Item]

/** Extracts the type of the id field from an item type */
export type IdOf<Item> = Item extends { id: string } ? Item["id"] : never

/**
 * A function that takes an item and returns a string value. Used to create indexes on collections.
 */
export type Accessor<Item> = (item: Item) => string
