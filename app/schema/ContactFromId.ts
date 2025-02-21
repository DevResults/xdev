import { E, ParseResult, S } from "lib/Effect"
import { Contact, ContactId } from "./Contact"
import { ProvidedContacts } from "./ContactCollection"

export const ContactFromId = S.transformOrFail(ContactId, S.typeSchema(Contact), {
  strict: true,
  decode: (id, _, ast) =>
    E.gen(function* () {
      const contacts = yield* ProvidedContacts
      return yield* contacts.effect.find(id)
    }).pipe(
      E.mapError(error => {
        return new ParseResult.Type(ast, id, error.message)
      }),
    ),

  encode: p => ParseResult.succeed(ContactId.make(p.id)),
})
