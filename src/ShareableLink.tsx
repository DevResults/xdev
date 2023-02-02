import { useRootDocumentId } from "./hooks/useRootDocumentId.js"

// a link to the root page with the root documentID
// you can copy the link or open it in a new tab
// longer-term, it could open a modal or put the link on your clipboard or whatever
export function ShareableLink(props: React.HTMLProps<HTMLAnchorElement>) {
  const rootDocumentId = useRootDocumentId()
  const shareLink = `${window.location.origin}#id=${rootDocumentId}`
  return (
    <a {...props} href={shareLink} target="_blank">
      Share
    </a>
  )
}
