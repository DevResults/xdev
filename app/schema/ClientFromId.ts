import { ParseResult, Schema as S } from "@effect/schema"
import { Effect as E } from "effect"
import { Client, ClientId } from "./Client"
import { ProvidedClients } from "./ClientCollection"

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
