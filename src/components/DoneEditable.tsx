import { type DocumentId } from "automerge-repo"
import { useDocument } from "automerge-repo-react-hooks"

import { useDones } from "../hooks"
import type { DoneData } from "../types"
import { DeleteButton } from "./DeleteButton"
import { DoneInput, type Props as InputProps } from "./DoneInput"
import { Likes } from "./Likes"

export const DoneEditable = ({ documentId, ...passthruProps }: Props) => {
  const { destroy } = useDones()

  const [doneData, changeDoneData] = useDocument<DoneData>(documentId)
  if (doneData === undefined) return null
  const { id, content, likes = [] } = doneData

  const onDestroy = () => {
    destroy(id)
  }

  return (
    <span className="block relative group py-1">
      <DoneInput
        content={content}
        {...passthruProps}
        onDestroy={onDestroy}
        onChange={content => {
          changeDoneData(d => {
            d.content = content
          })
        }}
      />
      <Likes likes={likes} />
      <span className="absolute right-0 top-0 opacity-5 group-hover:opacity-100 focus:opacity-100 ">
        <DeleteButton onDestroy={onDestroy} />
      </span>
    </span>
  )
}

type PassthruProps = Pick<
  InputProps,
  "isFocused" | "onFocus" | "onFocusNext" | "onFocusPrev"
>

export type Props = {
  documentId: DocumentId
  index: number
} & PassthruProps
