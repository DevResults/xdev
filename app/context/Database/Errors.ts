import { BaseError } from "schema/BaseError"
import type { CollectionItem } from "./types"

export class KeyNotFoundError extends BaseError("KeyNotFound") {
  constructor(context: { field: string; value: string }) {
    super(`An item with \`${context.field}\` equal to "${context.value}" wasn't found`, context)
  }
}

export class ItemNotFoundError<Item extends CollectionItem> extends BaseError("ItemNotFound") {
  constructor(context: { id: Item["id"] }) {
    super(`The item with ID "${context.id}" wasn't found`, context)
  }
}

export class KeyExistsError extends BaseError("DuplicateKey") {
  constructor(context: { field: string; value: string }) {
    super(`An item with \`${context.field}\` equal to "${context.value}" already exists`, context)
  }
}

export class DuplicateKeyError extends BaseError("DuplicateKey") {
  constructor(context: { key: string }) {
    super(`Duplicate values for \`${context.key}\` were found when building index`, context)
  }
}
