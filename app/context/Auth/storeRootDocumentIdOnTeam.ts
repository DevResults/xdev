import type { DocumentId } from "@automerge/automerge-repo"
import type { Team } from "@localfirst/auth"

export const storeRootDocumentIdOnTeam = (team: Team, id: DocumentId) => {
  team.addMessage({ type: "ROOT_DOCUMENT_ID", payload: id })
}
