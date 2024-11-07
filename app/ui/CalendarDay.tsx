import { LocalDate } from "@js-joda/core"
import { cx } from "lib/cx"
import { DAY_OF_MONTH, DAY_OF_WEEK, formatDate } from "lib/formatDate"
import { useEffect, useState } from "react"
import type { Contact } from "schema/Contact"
import { type DoneEntry, type DoneEntryId, type DoneEntryInput } from "schema/DoneEntry"
import { DoneEditable } from "./DoneEditable"
import { DoneInput } from "./DoneInput"

/** Displays a single day of the current user's dones */
export const CalendarDay = ({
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
      <h2
        className={cx([
          "items-center p-2 text-center tracking-tight",
          // mobile: dark line to right, day & date horizontal
          "flex border-b border-r border-r-black ",
          // desktop: dark line below, day & date vertical
          "sm:flex-col sm:border-r-0 sm:border-b-black",
        ])}
      >
        <span className="block flex-1 p-1 text-xs font-normal uppercase text-neutral-500">
          {formatDate(date, DAY_OF_WEEK)}
        </span>
        <span
          className={cx([
            "flex aspect-square w-10 items-center justify-center rounded-full font-serif text-xl font-bold text-neutral-900",
            { "bg-primary-500 text-white": isToday },
          ])}
        >
          {formatDate(date, DAY_OF_MONTH)}
        </span>
      </h2>
      <ul className="flex flex-col divide-y border-b p-2 sm:border-b-0">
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
