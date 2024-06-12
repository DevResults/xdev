import { type Client, type Project, type TimeEntry } from "types/types"

const DURATION_12_HOURS = 12 * 60

/***
 * Function isValid (TimeEntry)
 * Checks if a given entry of type {@link TimeEntry} is valid
 * The following rules are considered here:
 * - An entry with an unknown project is not valid
 * - An entry with an unknown client is not valid
 * - An entry with a negative duration is not valid
 * - An entry with a duration of over 12 hours is not valid
 * - An entry with an empty or zero duration is not valid
 * - An entry tagged with a project that has requireClient:true and no client tag is not valid
 * entry: A TimeEntry entity to be validated
 * return: -1 (invalid), 0 (invalid, because it is incomplete), 1 (valid)
 * ***/
export function isValid(entry: TimeEntry, context: Context) {
  const { clients, projects } = context
  const getClient = (clientId: string) => {
    return clients.find(c => c.code === clientId)
  }

  const getProject = (projectId: string) => {
    return projects.find(
      c =>
        c.code.toLowerCase() === projectId ||
        (c.code.split(":").length > 1 &&
          c.code.split(":")[1].replace(/^\s/i, "").toLowerCase() === projectId),
    )
  }

  let valid = -1
  if (entry.projectId) {
    const currentProject = getProject(entry.projectId.toLowerCase())
    if (currentProject) {
      if (currentProject.requiresClient) {
        if (entry.clientId) {
          const currentClient = getClient(entry.clientId)
          valid = currentClient ? 1 : -1
        } else {
          valid = -1
        }
      } else {
        valid = 1
      }
    }
  } else if (entry.clientId) {
    const currentClient = getClient(entry.clientId)
    if (currentClient) {
      valid = 1
    }
  }

  // We only check the duration in case other checks are looking good
  // because for now duration can't be null on TimeEntry
  if (valid === 1) {
    if (entry.durationMins === 0) {
      valid = 0
    } else if (entry.durationMins > 0 && entry.durationMins <= DURATION_12_HOURS) {
      valid = 1
    } else {
      valid = -1
    }
  }

  return valid
}

type Context = {
  clients: Array<Omit<Client, "timestamp">>
  projects: Array<Omit<Project, "timestamp">>
}
