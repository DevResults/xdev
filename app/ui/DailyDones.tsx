import { LocalDate } from "@js-joda/core"
import { useEffect, useState } from "react"
import type { Contact } from "schema/Contact"
import { type DoneEntry, type DoneEntryId, type DoneEntryInput } from "schema/DoneEntry"
import { DoneEditable } from "ui/DoneEditable"
import { DoneInput } from "ui/DoneInput"

/** Displays a single day of the current user's dones */
export const DailyDones = ({
  date,
  dones,
  onAddDone,
  onUpdateDone,
  onDestroyDone,
  self,
}: Props) => {
  const isToday = date.equals(LocalDate.now())

  const [focus, setFocus] = useState<number>(-1)

  useEffect(() => {
    if (isToday) setFocus(dones.length)
  }, [dones.length])

  const focusNext = () => setFocus((f: number) => Math.min(f + 1, dones.length))
  const focusPrev = () => setFocus((f: number) => Math.max(f - 1, 0))

  return (
    <>
      <ul className="flex flex-col divide-y  p-2 ">
        {/* existing dones */}
        {dones.map((done, index) => (
          <li key={done.id}>
            <DoneEditable
              done={done}
              index={index}
              onUpdate={content => onUpdateDone({ ...done, content })}
              onDestroy={() => onDestroyDone(done.id)}
              isFocused={focus === index}
              onFocus={setFocus}
              onFocusNext={focusNext}
              onFocusPrev={focusPrev}
              self={self}
            />
          </li>
        ))}
        {/* new done */}
        <li className="py-1 focus-within:border-b">
          <DoneInput
            key={dones.length} // this way we get a new instance after adding a done
            content=""
            isFocused={focus === dones.length}
            index={dones.length}
            onFocus={setFocus}
            onFocusNext={focusNext}
            onFocusPrev={focusPrev}
            onDestroy={() => {}}
            onChange={content => {
              onAddDone({ content, date, contactId: self.id })
              setFocus(dones.length + 1)
            }}
          />
        </li>
      </ul>
    </>
  )
}

type Props = {
  date: LocalDate
  dones: DoneEntry[]
  onAddDone: (input: DoneEntryInput) => void
  onUpdateDone: (done: { id: DoneEntryId } & Pick<DoneEntry, "content" | "likes">) => void
  onDestroyDone: (doneEntryId: DoneEntryId) => void
  self: Contact
}
