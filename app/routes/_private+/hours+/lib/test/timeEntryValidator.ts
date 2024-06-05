import { type TimeEntry } from "types/types"
import { CLIENTS } from "../../../../../data/clients"
import { PROJECTS } from "../../../../../data/projects"
/***
 * Function isValid (TimeEntry)
 * Checks if a given entry of type {@link TimeEntry} is valid
 * The following rules are considered here:
 * - An entry with an unknown project is not valid
 * - An entry with an unknown client is not valid
 * entry: A TimeEntry entity to be validated
 * return: -1 (invalid), 0 (valid but still incomplete), 1 (valid)
 * ***/
export function isValid(entry: TimeEntry) {
  if (entry.projectId) {
    const currentProject = PROJECTS.find(c => c.code === entry.projectId)
    if (currentProject) {
      // console.log("Valid entry")
      return 1
    }
  }

  if (entry.clientId) {
    const currentClient = CLIENTS.find(c => c.code === entry.clientId)
    if (currentClient) {
      // console.log("Valid entry")
      return 1
    }
  }

  // console.log("Invalid entry")
  return -1
}
