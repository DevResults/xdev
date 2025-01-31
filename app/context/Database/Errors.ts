import { Data } from "lib/Effect"
import type { CollectionItem } from "./types"

export class KeyNotFoundError //
  extends Data.TaggedError("KeyNotFound")<{ field: string; value: string }>
{
  message = `An item with ${this.field} "${this.value}" wasn't found`
}

export class ItemNotFoundError<Item extends CollectionItem> //
  extends Data.TaggedError("ItemNotFound")<{ id: Item["id"] }>
{
  message = `The item with ID "${this.id}" wasn't found`
}

export class KeyExistsError //
  extends Data.TaggedError("KeyExists")<{ field: string; value: string }>
{
  message = `An item with ${this.field} "${this.value}" already exists`
}
