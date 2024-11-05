import type { UserWithSecrets } from "@localfirst/auth"
import { contacts } from "data/contacts"
import Contact, { type ContactId } from "schema/Contact"

export const getInitialContacts = (user: UserWithSecrets, teamName: string): Contact[] => {
  // HACK: For now, we're going to load the list of DevResults users from a hard-coded list. We'll
  // only do this when (a) the username given is in that list (e.g. "herb" or "fred"), and (2) the
  // team name is "DevResults".
  const currentContact = contacts.find(c => c.id === user.userName)! // should never be undefined
  const isDevResults = currentContact && teamName === "DevResults"

  if (isDevResults) {
    return contacts.map(c => {
      // The current user has a real userId, so we'll use that
      return new Contact(
        c.id === user.userName ?
          {
            ...c,
            id: user.userId as ContactId,
          }
          // For everyone else, the userId is temporarily their first name in lower case
        : c,
      )
    })
  }

  // For non-DevResults people trying out the app, they'll be the only person on their team
  return [currentContact]
}
