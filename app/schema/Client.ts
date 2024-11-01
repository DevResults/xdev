import { ParseResult, Schema as S } from "@effect/schema"
import { Context, Effect as E, pipe } from "effect"
import { createId, Cuid } from "./Cuid"

// branded ID
export const ClientId = pipe(Cuid, S.brand("ClientId"))
export type ClientId = typeof ClientId.Type

export class Client extends S.Class<Client>("Client")({
  id: S.optionalWith(ClientId, { default: () => createId() as ClientId, exact: true }),
  code: S.String,
}) {}

// PROVIDER

/** Give this class a list of clients and you can use it to look up clientIds  */
export class ClientsProvider {
  private readonly index: Record<ClientId, Client> = {}

  constructor(private readonly clients: Client[]) {
    this.index = Object.fromEntries(clients.map(client => [client.id, client])) // turn array into map by id
  }

  getById = (id: ClientId) => this.index[id]

  getByCode = (input: string) =>
    this.clients.find(p => p.code.toLowerCase() === input.toLowerCase())
}

export class Clients extends Context.Tag("Clients")<Clients, ClientsProvider>() {}

// TRANSFORMATIONS

export const ClientFromId = S.transformOrFail(S.Union(ClientId, S.Null), S.Union(Client, S.Null), {
  strict: true,
  decode: (id, _, ast) =>
    Clients.pipe(
      E.andThen(clients => {
        if (id === null) return ParseResult.succeed(null)
        const client = clients.getById(id)
        return client ?
            ParseResult.succeed(client)
          : ParseResult.fail(new ParseResult.Type(ast, id, `Client with ID "${id}" not found`))
      }),
    ),
  encode: c => (c.id ? E.succeed(ClientId.make(c.id)) : E.succeed(null)),
})
