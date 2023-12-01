import { DocumentId, Repo } from "@automerge/automerge-repo"
import * as Auth from "@localfirst/auth"
import { storeRootDocumentIdOnTeam } from "./storeRootDocumentIdOnTeam"
import { getRootDocumentIdFromTeam } from "./getRootDocumentIdFromTeam"
import { SharedState } from "../types"

export const getRootDocumentId = (team: Auth.Team, repo: Repo): DocumentId => {
  const existingRootDocumentId = getRootDocumentIdFromTeam(team)
  // If this team already existed, it will have a rootDocumentId recorded on it.
  if (existingRootDocumentId !== undefined) {
    return existingRootDocumentId
  } else {
    // This is a new team, so create a new rootDocumentId
    const handle = repo.create<SharedState>()
    const newRootDocumentId = handle.documentId
    handle.change(s => (s.dones = []))

    storeRootDocumentIdOnTeam(team, newRootDocumentId)
    return newRootDocumentId
  }
}
