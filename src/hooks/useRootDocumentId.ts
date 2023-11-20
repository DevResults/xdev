import { useSelector } from "react-redux"
import { selectRootDocumentId } from "../store"

export const useRootDocumentId = () => useSelector(selectRootDocumentId)
