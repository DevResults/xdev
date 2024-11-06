import { useDones } from "hooks/useDones"
import { type DoneEntry } from "schema/DoneEntry"
import { DeleteButton } from "./DeleteButton"
import { DoneInput, type Props as InputProps } from "./DoneInput"
import { Likes } from "./Likes"

/**
 * Used for displaying the current user's own dones to them so they can edit them. Wraps a
 * DoneInput and adds the like button and delete button.
 */
export const DoneEditable = ({ done, ...passthruProps }: Props) => {
  // TODO: this doesn't belong here
  const { destroy, update } = useDones()

  if (done === undefined) return null
  const { content, likes = [] } = done

  const onDestroy = () => {
    destroy(done.id)
  }

  const updateDone = (content: string) => {
    update({ ...done, content })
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
