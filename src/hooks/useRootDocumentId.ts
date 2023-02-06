import { useRepo } from "automerge-repo-react-hooks"

import { getRootDocumentId } from "../util"

export const useRootDocumentId = () => {
  const repo = useRepo()
  return getRootDocumentId(repo)
}
