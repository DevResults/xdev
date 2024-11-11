import type { DocumentId } from "@automerge/automerge-repo"
import type { UserWithSecrets } from "@localfirst/auth"
import { contacts } from "data/contacts"
import { ContactId, Contact } from "schema/Contact"

export const getInitialContacts = (user: UserWithSecrets, teamName: string): Contact[] => {
  // HACK: For now, we're going to load the list of DevResults users from a hard-coded list. We'll
  // only do this when (a) the username given is in that list (e.g. "herb" or "fred"), and (2) the
  // team name is "DevResults".
  const currentContact = contacts.find(c => c.id === user.userName)! // should never be undefined
  const isDevResults = currentContact && teamName === "DevResults"

  if (isDevResults) {
    return contacts.map(c => {
      return new Contact({
        ...c,
        id: ContactId.make(
          c.id === user.userName ?
            // The current user has a real userId, so we'll use that
            user.userId
            // otherwise, we'll use the username as a placeholder
          : c.userName,
        ),
      })
    })
  }

  // For non-DevResults people trying out the app, they'll be the only person on their team
  return [
    new Contact({
      id: ContactId.make(user.userId),
      avatarUrl: "",
      firstName: user.userName,
      lastName: "",
      documentId: "" as DocumentId,
      userName: user.userName,
    }),
  ]
}
