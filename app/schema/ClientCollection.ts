import { Collection } from "context/Database/Collection"
import { Context } from "lib/Effect"
import { Client } from "./Client"

export class ClientCollection extends Collection<"clients", Client> {
  override readonly name = "clients" as const

  override readonly indexes = {
    code: { unique: true },
  } as const

  override readonly encode = Client.encode
}

// prettier-ignore
export class ProvidedClients extends Context.Tag("ProvidedClients")<ProvidedClients, ClientCollection>() { }
