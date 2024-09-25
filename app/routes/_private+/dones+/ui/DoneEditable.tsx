import { useDones } from "../hooks/useDones"
import { type DoneEntry } from "../schema/DoneEntry"
import { DeleteButton } from "./DeleteButton"
import { DoneInput, type Props as InputProps } from "./DoneInput"
import { Likes } from "./Likes"

export const DoneEditable = ({ done, ...passthruProps }: Props) => {
  const { destroy, updateContent } = useDones()

  if (done === undefined) return null
  const { content, likes = [] } = done

  const onDestroy = () => {
    destroy(done.id)
  }

  const updateDone = (content: string) => {
    updateContent({ ...done, content })
  }

  return (
    <span className="group relative block py-1">
      <DoneInput content={content} {...passthruProps} onDestroy={onDestroy} onChange={updateDone} />
      <Likes likes={[...likes]} />
      <span className="absolute right-0 top-0 opacity-5 focus:opacity-100 group-hover:opacity-100 ">
        <DeleteButton onDestroy={onDestroy} />
      </span>
    </span>
  )
}

type PassthruProps = Pick<InputProps, "isFocused" | "onFocus" | "onFocusNext" | "onFocusPrev">

export type Props = {
  done: DoneEntry
  index: number
} & PassthruProps
