import { ParseResult, Schema as S } from "@effect/schema"
import { Collection } from "context/Database/Collection"
import { Context, Effect as E, Either, pipe } from "effect"
import { BaseError } from "./BaseError"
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

// PROVIDER

/** Give this class a list of clients and you can use it to look up clientIds  */
export class ClientsProvider {
  private readonly index: Record<ClientId, Client> = {}

  constructor(private readonly clients: Client[]) {
    this.index = Object.fromEntries(clients.map(client => [client.id, client])) // turn array into map by id
  }

  getById = (id: ClientId) => {
    const client = this.index[id]
    return client ? E.succeed(client) : E.fail(new IdNotFoundError({ id }))
  }

  getByCode = (input: string) => {
    const client = this.clients.find(p => p.code.toLowerCase() === input.toLowerCase())
    return client ? E.succeed(client) : E.fail(new CodeNotFoundError({ input }))
  }
}

export class ProvidedClients extends Context.Tag("ProvidedClients")<
  ProvidedClients,
  ClientsProvider
>() {}

// TRANSFORMATIONS

export const ClientFromId = S.transformOrFail(ClientId, Client, {
  strict: true,
  decode: (id, _, ast) =>
    E.gen(function* () {
      const clients = yield* ProvidedClients
      const result = yield* E.either(clients.getById(id))

      if (Either.isLeft(result)) {
        const error = result.left
        return yield* ParseResult.fail(new ParseResult.Type(ast, id, error.message))
      }

      const client = result.right
      return yield* ParseResult.succeed(client)
    }),

  encode: p => ParseResult.succeed(ClientId.make(p.id)),
})

// ERROR

export class IdNotFoundError extends BaseError("ClientProvider/IdNotFound") {
  constructor(context: { id: ClientId }) {
    super(`The client ID "${context.id}" doesn't match a known client`, context)
  }
}

export class CodeNotFoundError extends BaseError("ClientProvider/CodeNotFound") {
  constructor(context: { input: string }) {
    super(`The client code "${context.input}" doesn't match a known client`, context)
  }
}

export class ClientCollection extends Collection<"clients", Client> {
  override readonly name = "clients" as const

  override readonly indexes = {
    code: { unique: true },
  } as const

  override readonly encode = Client.encode
}
