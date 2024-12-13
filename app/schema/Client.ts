import { Schema as S } from "@effect/schema"
import { pipe } from "effect"
import { stripUndefined } from "lib/stripUndefined"
import { Cuid } from "./Cuid"
import { withDefault, withDefaultId } from "./lib/withDefault"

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
