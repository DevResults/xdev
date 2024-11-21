import type { ChangeFn } from "@automerge/automerge"
import type { RootEncoded } from "schema/Root"
import type { Collection } from "./Collection"

export class Database {
  constructor(
    private readonly collections: Record<string, Collection<any>>,
    private readonly changeFn: (fn: ChangeFn<RootEncoded>) => void,
  ) {}

  /** Returns a collection by name */
  collection(name: string) {
    if (!(name in this.collections)) throw new Error(`Collection '${name}' not found`)
    return this.collections[name]
  }
}
