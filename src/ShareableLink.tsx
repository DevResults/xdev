import { Button } from "./Button.js"
import { useRootDocumentId } from "./hooks/useRootDocumentId.js"
import { PropsOf } from "./util/PropsOf.js"

/**
 * A link to the root page with the root documentID. You can copy the link or open it in a new tab.
 */
export function ShareableLink(props: PropsOf<typeof Button<"a">>) {
  const rootDocumentId = useRootDocumentId()
  const shareLink = `${window.location.origin}#id=${rootDocumentId}`
  // TODO: this could open a modal or put the link on your clipboard or whatever
  return (
    <div>
      <Button size="xs" tag="a" href={shareLink} target="_blank" {...props}>
        Share
      </Button>
    </div>
  )
}
