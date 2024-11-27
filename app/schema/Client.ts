import { ParseResult, Schema as S } from "@effect/schema"
import { Collection } from "context/Database/Collection"
import { Context, Effect as E, pipe } from "effect"
import { Cuid } from "./Cuid"
import { withDefaultId } from "./withDefault"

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
      try {
        const c = yield* clients.find(id)
        return yield* ParseResult.succeed(c as Client)
      } catch {
        return yield* ParseResult.fail(new ParseResult.Type(ast, id, "Client not found"))
      }
    }),

  encode: p => ParseResult.succeed(ClientId.make(p.id)),
})
