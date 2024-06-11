import { type TimeEntry, type Client } from "types/types"
import { getClient, isValid } from "./test/timeEntryValidator"

/***
 * Function timeEntryParser
 * Checks if a given text string can be converted to a {@link TimeEntry} and calls the isValid to check if it's valid
 * The following rules are considered here:
 * - An entry with an empty client tag is not valid
 * - An entry with an unknown client tag is not valid
 * - An entry with more than one client tag is not valid
 * entry: A text string value (expected to be in the format @clientTag , #project, hours, description) to be parsed and creating a TimeEntry if it's valid
 * return: A TimeEntry object if the parsed text generates a valid TimeEntry and undefined if the text generates a invalid TimeEntry
 * ***/
const clientTagsRegex = /^@(\w+)/ // Expects to find a client with a @ prefix and with text data

export function timeEntryParser(text: string): Omit<TimeEntry, "timestamp"> | undefined {
  if (text.length === 0) return undefined
  // Split the text string by ',', set all text to lower case because the comparisons will be case-insensitive
  // and replacing the first whitespace when we have a string like @client, #aProject, A given description
  // so we only get the information we want to
  const tokenStrings = text.split(",").map(t => t.toLowerCase().replace(/^\s/i, ""))
  const durationMins = 1 // assuming that we will allow for partial entries we set a default duration of 1h
  let index = 0
  let clientTags = 0
  let clientTagIndex = -1
  for (const token of tokenStrings) {
    if (clientTagsRegex.test(token)) {
      clientTags++
      clientTagIndex = index
    }

    index++
  }

  let hasError = false
  if (clientTags > 1) {
    hasError = true
  }

  if (tokenStrings.length === 1 || hasError) return undefined

  // Removing the @ of the clientTag before checking if the client exists
  const clientId = tokenStrings[clientTagIndex].replace("@", "")
  const client: Omit<Client, "timestamp"> | undefined = getClient(clientId)
  if (!client) return undefined

  const timeEntry: Omit<TimeEntry, "timestamp"> = {
    id: "",
    userId: "",
    clientId: clientTags === 1 ? client.code.toLowerCase() : "",
    date: "",
    durationMins,
    projectId: "",
  }

  return isValid(timeEntry as TimeEntry) === 1 ? timeEntry : undefined
}
