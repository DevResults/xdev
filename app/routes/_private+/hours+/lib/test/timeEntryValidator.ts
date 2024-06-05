import { type TimeEntry } from "types/types"
import { CLIENTS } from "../../../../../data/clients"
import { PROJECTS } from "../../../../../data/projects"

const DURATION_12_HOURS = 12 * 60
/***
 * Function isValid (TimeEntry)
 * Checks if a given entry of type {@link TimeEntry} is valid
 * The following rules are considered here:
 * - An entry with an unknown project is not valid
 * - An entry with an unknown client is not valid
 * - An entry with a duration of over 12 hours is not valid
 * - An entry with an empty or zero duration is not valid
 * entry: A TimeEntry entity to be validated
 * return: -1 (invalid), 0 (invalid, because it is incomplete), 1 (valid)
 * ***/
export function isValid(entry: TimeEntry) {
  let valid = -1
  if (entry.projectId) {
    const currentProject = PROJECTS.find(c => c.code === entry.projectId)
    if (currentProject) {
      // console.log("Valid entry")
      valid = 1
    }
  }

  if (entry.clientId) {
    const currentClient = CLIENTS.find(c => c.code === entry.clientId)
    if (currentClient) {
      // console.log("Valid entry")
      valid = 1
    }
  }

  if (valid) {
    if (entry.durationMins === 0) {
      // console.log("Invalid entry (Incomplete)")
      valid = 0
    } else if (entry.durationMins <= DURATION_12_HOURS) {
      // console.log("Valid entry")
      valid = 1
    } else {
      // console.log("Invalid entry")
      valid = -1
    }
  }

  return valid
}
