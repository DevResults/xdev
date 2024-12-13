import { ParseResult, Schema as S } from "@effect/schema"
import { Collection } from "context/Database/Collection"
import { Context, Effect as E, pipe } from "effect"
import { stripUndefined } from "lib/stripUndefined"
import { BaseError } from "./BaseError"
import { Cuid } from "./Cuid"
import { withDefault, withDefaultId } from "./withDefault"

export const ClientId = pipe(Cuid, S.brand("ClientId"))
export type ClientId = typeof ClientId.Type

export class Client extends S.Class<Client>("Client")({
  id: withDefaultId(ClientId),
  code: S.String,
  description: S.optional(S.String),
  timestamp: S.DateFromNumber.pipe(withDefault(() => new Date())),
}) {
  static decode = S.decodeSync(Client)
  static encode = (client: Client) =>
    pipe(
      client, //
      S.encodeSync(Client),
      stripUndefined,
    )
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

export const ClientFromId = S.transformOrFail(ClientId, S.typeSchema(Client), {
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
