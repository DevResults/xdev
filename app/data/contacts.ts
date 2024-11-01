import type { Contact } from "types/types"

//  These will be replaced with contact information that people can edit

export const contacts: Array<Omit<Contact, "documentId">> = [
  {
    userId: "herb",
    firstName: "Herb",
    lastName: "Caudill",
    avatarUrl: "https://www.devresults.com/images/staff/square/herb.jpg",
  },
  {
    userId: "shane",
    firstName: "Shane",
    lastName: "Kunkle",
    avatarUrl: "https://www.devresults.com/images/staff/square/shane.jpg",
  },
  {
    userId: "brent",
    firstName: "Brent",
    lastName: "Keller",
    avatarUrl: "https://www.devresults.com/images/staff/square/brent.jpg",
  },
  {
    userId: "leslie",
    firstName: "Leslie",
    lastName: "Sage",
    avatarUrl: "https://www.devresults.com/images/staff/square/leslie.jpg",
  },
  {
    userId: "ritika",
    firstName: "Ritika",
    lastName: "Bhasker",
    avatarUrl: "https://www.devresults.com/images/staff/square/ritika.jpg",
  },
  {
    userId: "aasit",
    firstName: "Aasit",
    lastName: "Nanavati",
    avatarUrl: "https://www.devresults.com/images/staff/square/aasit.jpg",
  },
  {
    userId: "reid",
    firstName: "Reid",
    lastName: "Porter",
    avatarUrl: "https://www.devresults.com/images/staff/square/reid.jpg",
  },
  {
    userId: "nathan",
    firstName: "Nathan",
    lastName: "Gerhart",
    avatarUrl: "https://www.devresults.com/images/staff/square/nathan.jpg",
  },
  {
    userId: "fred",
    firstName: "Fred",
    lastName: "Pinto",
    avatarUrl: "https://www.devresults.com/images/staff/square/fred.jpg",
  },
  {
    userId: "colleen",
    firstName: "Colleen",
    lastName: "Williams",
    avatarUrl:
      "https://github.com/local-first-web/auth/assets/2136620/c7499fc3-89ce-4577-953c-2ff23ea353c4",
  },
] as Contact[]
