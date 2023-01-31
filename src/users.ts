import { ChronoUnit, DayOfWeek, LocalTime } from "@js-joda/core"
import { User } from "./types"

export const USERS: User[] = [
  {
    userId: "herb",
    firstName: "Herb",
    lastName: "Caudill",
    avatarUrl: "https://www.devresults.com/images/staff/square/herb.jpg",
    notifications: [],
  },
  {
    userId: "shane",
    firstName: "Shane",
    lastName: "Kunkle",
    avatarUrl: "https://www.devresults.com/images/staff/square/shane.jpg",
    notifications: [],
  },
  {
    userId: "brent",
    firstName: "Brent",
    lastName: "Keller",
    avatarUrl: "https://www.devresults.com/images/staff/square/brent.jpg",
    notifications: [],
  },
  {
    userId: "leslie",
    firstName: "Leslie",
    lastName: "Sage",
    avatarUrl: "https://www.devresults.com/images/staff/square/leslie.jpg",
    notifications: [],
  },
  {
    userId: "ritika",
    firstName: "Ritika",
    lastName: "Bhasker",
    avatarUrl: "https://www.devresults.com/images/staff/square/ritika.jpg",
    notifications: [],
  },
  {
    userId: "aasit",
    firstName: "Aasit",
    lastName: "Nanavati",
    avatarUrl: "https://www.devresults.com/images/staff/square/aasit.jpg",
    notifications: [],
  },
  {
    userId: "reid",
    firstName: "Reid",
    lastName: "Porter",
    avatarUrl: "https://www.devresults.com/images/staff/square/reid.jpg",
    notifications: [],
  },
  {
    userId: "nathan",
    firstName: "Nathan",
    lastName: "Gerhart",
    avatarUrl: "https://www.devresults.com/images/staff/square/nathan.jpg",
    notifications: [],
  },
  {
    userId: "fred",
    firstName: "Fred",
    lastName: "Pinto",
    avatarUrl: "https://www.devresults.com/images/staff/square/fred.jpg",
    notifications: [
      {
        content: "Notification of 21:09:00",
        dayOfWeek: DayOfWeek.MONDAY,
        when: LocalTime.parse("21:09:00").truncatedTo(ChronoUnit.SECONDS),
        notified: false,
      },
      {
        content: "Notification of 21:09:30",
        dayOfWeek: DayOfWeek.MONDAY,
        when: LocalTime.parse("21:09:30").truncatedTo(ChronoUnit.SECONDS),
        notified: false,
      },
      {
        content: "Notification of 21:10:00",
        dayOfWeek: DayOfWeek.MONDAY,
        when: LocalTime.parse("21:10:00").truncatedTo(ChronoUnit.SECONDS),
        notified: false,
      },
    ],
  },
  {
    userId: "sam",
    firstName: "Sam",
    lastName: "Sesay",
    avatarUrl: "https://www.devresults.com/images/staff/square/sam.jpg",
    notifications: [],
  },
]
