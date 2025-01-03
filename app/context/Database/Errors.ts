import { BaseError } from "schema/BaseError"
import type { CollectionItem } from "./types"

export class KeyNotFoundError //
  extends BaseError<{ field: string; value: string }>("KeyNotFound")
{
  constructor(context: { field: string; value: string }) {
    super(`An item with ${context.field} "${context.value}" wasn't found`, context)
  }
}

export class ItemNotFoundError<Item extends CollectionItem> //
  extends BaseError<{ id: string }>("ItemNotFound")
{
  constructor(context: { id: Item["id"] }) {
    super(`The item with ID "${context.id}" wasn't found`, context)
  }
}

export class KeyExistsError //
  extends BaseError<{ field: string; value: string }>("KeyExists")
{
  constructor(context: { field: string; value: string }) {
    super(`An item with ${context.field} "${context.value}" already exists`, context)
  }
}
