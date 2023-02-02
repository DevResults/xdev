import { getRootDocumentId } from "./util/getRootDocumentId"
import { useRepo } from "automerge-repo-react-hooks"

// a link to the root page with the root documentID
// you can copy the link or open it in a new tab
// longer-term, it could open a modal or put the link on your clipboard or whatever
export function ShareableLink(props: React.HTMLProps<HTMLAnchorElement>) {
  const sharedLink = `${window.location.origin}#id=${getRootDocumentId(
    useRepo()
  )}`
  return (
    <a {...props} href={sharedLink} target="_blank">
      Share
    </a>
  )
}
