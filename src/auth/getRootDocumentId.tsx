import { DocumentId, Repo } from "@automerge/automerge-repo"
import * as Auth from "@localfirst/auth"
import { storeRootDocumentIdOnTeam } from "./storeRootDocumentIdOnTeam"
import { getRootDocumentIdFromTeam } from "./getRootDocumentIdFromTeam"

export const getRootDocumentId = (team: Auth.Team, repo: Repo): DocumentId => {
  const existingRootDocumentId = getRootDocumentIdFromTeam(team)
  // If this team already existed, it will have a rootDocumentId recorded on it.
  if (existingRootDocumentId !== undefined) {
    return existingRootDocumentId
  } else {
    // This is a new team, so create a new rootDocumentId
    const handle = repo.create()
    const newRootDocumentId = handle.documentId

    storeRootDocumentIdOnTeam(team, newRootDocumentId)
    return newRootDocumentId
  }
}
