import { ParseResult, Schema as S } from "@effect/schema"
import { Collection } from "context/Database/Collection"
import { Context, Effect as E, pipe, type Data } from "effect"
import { Cuid } from "./Cuid"
import { withDefaultId } from "./withDefault"
import { BaseError } from "./BaseError"
import type { TaggedErrorClass } from "@effect/schema/Schema"
import { KeyNotFoundError } from "context/Database/Errors"

// branded ID
export const ClientId = pipe(Cuid, S.brand("ClientId"))
export type ClientId = typeof ClientId.Type

export class Client extends S.Class<Client>("Client")({
  id: withDefaultId(ClientId),
  code: S.String,
  description: S.optional(S.String),
}) {
  static decode = S.decodeSync(Client)
  static encode = S.encodeSync(Client)
}

export type ClientEncoded = typeof Client.Encoded

// COLLECTION

export class ClientCollection extends Collection<"clients", Client> {
  override readonly name = "clients" as const

  override readonly indexes = {
    code: { unique: true },
  } as const

  override readonly encode = Client.encode
}

// prettier-ignore
export class ProvidedClients extends Context.Tag("ProvidedClients")<ProvidedClients, ClientCollection>() {}

// TRANSFORMATIONS

export const ClientFromId = S.transformOrFail(ClientId, Client, {
  strict: true,
  decode: (id, _, ast) =>
    E.gen(function* () {
      const clients = yield* ProvidedClients
      return yield* clients.find(id)
    }).pipe(
      E.mapError(error => {
        return new ParseResult.Type(ast, id, error.message)
      }),
    ),

  encode: p => ParseResult.succeed(ClientId.make(p.id)),
})

// ERRORS

export class ClientCodeNotFoundError extends BaseError("ClientCodeNotFound") {
  constructor(context: { input: string }) {
    super(`The client code "${context.input}" doesn't match a known client`, context)
  }
}
