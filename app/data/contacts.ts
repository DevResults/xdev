import type { DocumentId } from "@automerge/automerge-repo"
import { type ContactId, Contact } from "schema/Contact"

//  These will be replaced with contact information that people can edit

export const contacts = [
  {
    userName: "herb",
    firstName: "Herb",
    lastName: "Caudill",
    avatarUrl: "https://www.devresults.com/images/staff/square/herb.jpg",
  },
  {
    userName: "shane",
    firstName: "Shane",
    lastName: "Kunkle",
    avatarUrl: "https://www.devresults.com/images/staff/square/shane.jpg",
  },
  {
    userName: "brent",
    firstName: "Brent",
    lastName: "Keller",
    avatarUrl: "https://www.devresults.com/images/staff/square/brent.jpg",
  },
  {
    userName: "leslie",
    firstName: "Leslie",
    lastName: "Sage",
    avatarUrl: "https://www.devresults.com/images/staff/square/leslie.jpg",
  },
  {
    userName: "ritika",
    firstName: "Ritika",
    lastName: "Bhasker",
    avatarUrl: "https://www.devresults.com/images/staff/square/ritika.jpg",
  },
  {
    userName: "aasit",
    firstName: "Aasit",
    lastName: "Nanavati",
    avatarUrl: "https://www.devresults.com/images/staff/square/aasit.jpg",
  },
  {
    userName: "reid",
    firstName: "Reid",
    lastName: "Porter",
    avatarUrl: "https://www.devresults.com/images/staff/square/reid.jpg",
  },
  {
    userName: "nathan",
    firstName: "Nathan",
    lastName: "Gerhart",
    avatarUrl: "https://www.devresults.com/images/staff/square/nathan.jpg",
  },
  {
    userName: "fred",
    firstName: "Fred",
    lastName: "Pinto",
    avatarUrl: "https://www.devresults.com/images/staff/square/fred.jpg",
  },
  {
    userName: "colleen",
    firstName: "Colleen",
    lastName: "Williams",
    avatarUrl:
      "https://github.com/local-first-web/auth/assets/2136620/c7499fc3-89ce-4577-953c-2ff23ea353c4",
  },
].map(
  contact =>
    new Contact({
      ...contact,
      id: contact.userName as ContactId,
      documentId: "" as DocumentId,
    }),
)
