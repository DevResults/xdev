import { useRootDocumentId } from "../hooks/useRootDocumentId.js"
import { Button } from "./Button.js"

/**
 * A link to the root page with the root documentID. You can copy the link or open it in a new tab.
 */
export function ShareableLink() {
  const rootDocumentId = useRootDocumentId()
  const shareLink = `${window.location.origin}#id=${rootDocumentId}`
  // LATER: this could open a modal or put the link on your clipboard or whatever
  return (
    <div>
      <Button size="xs" tag="a" href={shareLink} target="_blank">
        Share
      </Button>
    </div>
  )
}
