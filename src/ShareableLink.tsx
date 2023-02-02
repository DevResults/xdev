import { Button } from "./Button.js"
import { useRootDocumentId } from "./hooks/useRootDocumentId.js"

/**
 * A link to the root page with the root documentID. You can copy the link or open it in a new tab.
 */
export function ShareableLink(props: React.HTMLProps<HTMLAnchorElement>) {
  const rootDocumentId = useRootDocumentId()
  const shareLink = `${window.location.origin}#id=${rootDocumentId}`
  // TODO: this could open a modal or put the link on your clipboard or whatever
  return (
    <div>
      <Button
        buttonSize="xs"
        tag="a"
        href={shareLink}
        target="_blank"
        {...props}
      >
        Share
      </Button>
    </div>
  )
}
