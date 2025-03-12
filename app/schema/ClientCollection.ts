import { Context, Data } from "lib/Effect"
import type { Client } from "./Client"

export type ClientCollection = Client[]

// prettier-ignore
export class ProvidedClients extends Context.Tag("ProvidedClients")<ProvidedClients, ClientCollection>() { }

export class ClientNotFoundError //
  extends Data.TaggedError("ClientCollection/ClientNotFound")<{ code: string }>
{
  message = `There is no client with code "${this.code}"`
}
