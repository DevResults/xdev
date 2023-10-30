import { parseAutomergeUrl } from "@automerge/automerge-repo"
import { getRootDocumentId } from "../util"

/**
 * A link to the root page with the root documentID. You can copy the link or open it in a new tab.
 */
export function ShareableLink() {
  const rootDocumentUrl = getRootDocumentId()!
  const { documentId } = parseAutomergeUrl(rootDocumentUrl)

  const shareLink = `${window.location.origin}#id=${documentId}`

  // LATER: this could open a modal or put the link on your clipboard or whatever
  return (
    <a href={shareLink} target="_blank">
      Share
    </a>
  )
}
