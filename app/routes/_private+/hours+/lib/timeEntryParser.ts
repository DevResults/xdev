import { type TimeEntry, type Client, type Project } from "types/types"
import { CLIENTS } from "data/clients"
import { PROJECTS } from "data/projects"
import { VALID } from "types/ValidationResult"
import { isValid } from "./timeEntryValidator"

/***
 * Function timeEntryParser
 * Checks if a given text string can be converted to a {@link TimeEntry} and calls the isValid to check if it's valid
 * The following rules are considered here:
 * - An entry with an empty client tag is not valid
 * - An entry with an unknown client tag is not valid
 * - An entry with more than one client tag is not valid
 * - An entry with an empty project tag is not valid
 * - An entry with an unknown project tag is not valid
 * - An entry with more than one project tag is not valid
 * - An entry with a valid partial project tag is valid. A partial project tag is all after the ":" character like in "Business: Proposals"
 * - An entry with only one negative duration or positive duration greater than 12 hours is not valid
 * - An entry with only one duration information as decimal (2.25, .5) format is valid
 * - An entry with only one duration information as hours:minutes (2:15, :30 or 1h, 1h30) is valid
 * - An entry with only one duration information as min (90m, 30min) is valid
 * - An entry with more than one duration tag or with invalid duration pattern is not valid
 * entry: A text string value (expected to be in the format @clientTag , #project, hours, description) to be parsed and creating a TimeEntry if it's valid
 * return: A TimeEntry object if the parsed text generates a valid TimeEntry and undefined if the text generates a invalid TimeEntry
 * ***/

/** Defining regex patterns for the timeEntryParser **/
// Expects to find a duration text in the decimal format like 2.15 or .25
const decimalRegex = /(\d+)?.(\d+)/
// Expects to find a duration text in the hours:minutes format like 2:45 or :55
const hoursMinNumericRegex = /(\d+)?:(\d+)/
// Expects to find a duration text in the format like 1h45 or 1h
const hoursMinLiteralRegex = /(\d+)h(\d+)|(\d+)h/
// Expects to find a duration text in the format like 45min or 15m
const onlyMinLiteralRegex = /(\d+)min|m/

export function timeEntryParser(text: string): Omit<TimeEntry, "timestamp"> | undefined {
  if (text.length === 0) return undefined
  // For now we are assuming that the pattern is a string separated by spaces and with client,
  // project, duration tags anywhere in the text and that anything other than taga
  /** TODO: Handle cases where we copy  */
  let parsedText = text
  const { clients, projects } = { clients: CLIENTS, projects: PROJECTS }

  const { clientCodes, clientParsedText } = getClientTags(clients, parsedText)
  parsedText = clientParsedText

  if (clientCodes.length > 1) return undefined
    return projects.find(
      c =>
        c.code.toLowerCase() === projectId ||
        (c.code.split(":").length > 1 &&
          c.code.split(":")[1].replace(/^\s/i, "").toLowerCase() === projectId),
    )
  }

  if (text.length === 0) return undefined
  // Split the text string by ',', set all text to lower case because the comparisons will be case-insensitive
  // and replacing the first whitespace when we have a string like @client, #aProject, A given description
  // so we only get the information we want to
  const tokenStrings = text.split(",").map(t => {
    const tWithoutBegginingWhiteSpace = t.replace(/^\s/i, "")
    return (
        clientTagsRegex.test(tWithoutBegginingWhiteSpace) ||
          projectTagsRegex.test(tWithoutBegginingWhiteSpace) ||
          decimalRegex.test(tWithoutBegginingWhiteSpace) ||
          hoursMinNumericRegex.test(tWithoutBegginingWhiteSpace) ||
          hoursMinLiteralRegex.test(tWithoutBegginingWhiteSpace) ||
          onlyMinLiteralRegex.test(tWithoutBegginingWhiteSpace)
      ) ?
        tWithoutBegginingWhiteSpace.toLowerCase()
      : tWithoutBegginingWhiteSpace
  })
  // let durationMins = 1

  const {
    clientTags,
    projectTags,
    durationTags,
    clientTagIndex,
    projectTagIndex,
    durationMins,
    hasDescription,
    description,
  } = getTimeEntryInfoFromTags(tokenStrings)

  let hasError = false
  if (clientTags > 1) {
    hasError = true
  }

  if (projectTags > 1) {
    hasError = true
  }

  if (durationTags > 1 || durationMins === -1) {
    hasError = true
  }

  if (tokenStrings.length === 1 || tokenStrings.length > 4 || hasError) return undefined

  let client: Omit<Client, "timestamp"> | undefined
  // Removing the @ of the clientTag before checking if the client exists
  if (clientTagIndex > -1) {
    const clientId = tokenStrings[clientTagIndex].replace("@", "")
    client = getClient(clientId)
    if (!client) return undefined
  const { projectCodes, projectParsedText } = getProjectTags(projects, parsedText)
  parsedText = projectParsedText

  if (projectCodes.length > 1) return undefined

  let project: Omit<Project, "timestamp"> | undefined
  if (projectTagIndex > -1) {
    // Removing the # of the projectTag before checking if the project exists
    const projectId = tokenStrings[projectTagIndex].replace("#", "")
    project = getProject(projectId)
    if (!project && projectTags === 1) return undefined
  }

  const timeEntry: Omit<TimeEntry, "timestamp"> = {
    id: "",
    userId: "",
    clientId: clientTags === 1 ? client!.id : "",
    date: "",
    durationMins,
    projectId: projectTags === 1 ? project!.id : "",
  }

  if (hasDescription) timeEntry.description = description

  return isValid(timeEntry as TimeEntry, { clients, projects }) === VALID ? timeEntry : undefined
}

function getClientTags(clients: Array<Omit<Client, "timestamp">>, parsedText: string) {
  const buildClientsRegex = () => {
    return clients.map(d => {
      return new RegExp("@" + d.code + "([\\s|,]?)", "i")
    })
  }

  const clientsRegex = buildClientsRegex()
  const clientCodes: string[] = []
  for (const regx of clientsRegex) {
    const matches = parsedText.match(regx)
    if (matches) {
      const clientTag = matches[0]
      parsedText = parsedText.replace(clientTag, "")
      clientCodes.push(clientTag.toLowerCase().replace("@", "").replace(" ", "").replace(",", ""))
    }
  }

  return { clientCodes, clientParsedText: parsedText }
}

function getProjectTags(projects: Array<Omit<Project, "timestamp">>, parsedText: string) {
  const buildProjectsRegex = () => {
    return projects.map(d => {
      if (d.code.includes(":")) {
        const colonIndex = d.code.indexOf(":")
        const codePartTwo = d.code.slice(colonIndex + 2)
        return new RegExp("#(" + d.code + "([\\s|,]?)|" + codePartTwo + "([\\s|,]?))", "i")
      }

      return new RegExp("#" + d.code + "([\\s|,]?)", "i")
    })
  }

  const projectsRegex = buildProjectsRegex()
  const projectCodes: string[] = []

  for (const regx of projectsRegex) {
    const matches = parsedText.match(regx)
    if (matches) {
      const projectTag = matches[0]

      parsedText = parsedText.replace(projectTag, "")
      projectCodes.push(projectTag.toLowerCase().replace("#", "").replace(",", ""))
    }
  }

  return { projectCodes, projectParsedText: parsedText }
}

function calculateDuration(token: string) {
  let durationMins = -1
  if (hoursMinLiteralRegex.test(token)) {
    const hoursText = token.split("h")[0]
    const minText = token.split("h")[1]

    if (Number.isNaN(Number(hoursText)) || Number.isNaN(Number(minText))) {
      durationMins = 0
    } else {
      let duration = 0

      const hours = Number(hoursText)
      duration = hours * 60

      const min = Number(minText)
      duration += min

      durationMins = duration
    }
  } else if (hoursMinNumericRegex.test(token)) {
    const hoursText = token.split(":")[0]
    const minText = token.split(":")[1]
    if (Number.isNaN(Number(hoursText)) || Number.isNaN(Number(minText))) {
      durationMins = 0
    } else {
      let duration = 0

      const hours = Number(hoursText)
      duration = hours * 60

      const min = Number(minText)
      duration += min

      durationMins = duration
    }
  } else if (onlyMinLiteralRegex.test(token)) {
    const minText = token.replace("min", "").replace("m", "")

    const min = Number(minText)

    durationMins = min - Math.floor(min) === 0 ? min : 0
  } else if (decimalRegex.test(token)) {
    const hours = Number(token)
    durationMins = hours * 60
  }

  return durationMins
}
