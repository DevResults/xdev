import type { Collection } from "./Collection"

export class Database {
  constructor(private readonly collections: Record<string, Collection<any, any>>) {}

  /** Returns a collection by name */
  collection(name: keyof typeof this.collections) {
    if (!(name in this.collections)) throw new Error(`Collection '${name}' not found`)
    return this.collections[name]
  }
}
