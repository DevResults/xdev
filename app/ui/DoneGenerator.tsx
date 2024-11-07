import { LocalDate } from "@js-joda/core"
import { Button } from "@ui/button"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@ui/dialog"
import { useState } from "react"
import { type Contact } from "schema/Contact"
import { type DoneEntryInput } from "schema/DoneEntry"
import { RadioGroup } from "ui/RadioGroup"
import { generateDones } from "../lib/generateDones"

export const DoneGenerator = ({
  defaultOpen = false,
  destroyAll = () => {},
  add = () => {},
  contacts,
  onClose = () => {},
}: Props) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  const weekOptions = ["1", "2", "5", "10", "20", "50", "200", "none"]
  const [weeks, setWeeks] = useState(Number(weekOptions[0]))

  const productivityOptions = [
    { value: ".5", label: "chill", title: "3-4 dones per person, per week" },
    { value: "1", label: "focused", title: "7 dones per person, per week" },
    { value: "5", label: "workaholic", title: "35 dones per person, per week" },
  ]
  const [productivity, setProductivity] = useState(Number(productivityOptions[1].value))

  const enthusiasmOptions = [
    { value: "0.05", label: <span className="text-xl">🙂</span> },
    { value: "0.1", label: <span className="text-xl">😃</span> },
    { value: "0.5", label: <span className="text-xl">🥰</span> },
  ]
  const [enthusiasm, setEnthusiasm] = useState(Number(enthusiasmOptions[1].value))

  const discardOptions = [
    { value: "true", label: "discard" },
    { value: "false", label: "keep" },
  ]
  const [discard, setDiscard] = useState(true)

  const onConfirm = () => {
    if (discard) destroyAll()
    const dones = generateDones({
      today: LocalDate.now(),
      weeks,
      productivity,
      enthusiasm,
      contacts,
    })
    for (const done of dones) add(done)
    setIsOpen(false)
    onClose()
  }

  const onCancel = () => {
    setIsOpen(false)
    onClose()
  }

  return (
    <Dialog
      open={isOpen}
      onOpenChange={open => {
        setIsOpen(open)
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Generate dummy data</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col space-y-4 ">
            <RadioGroup
              label="Weeks"
              initialValue={weeks.toString()}
              onChange={v => setWeeks(Number(v))}
              options={weekOptions}
            />
            <RadioGroup
              label="Productivity"
              initialValue={productivity.toString()}
              onChange={v => setProductivity(Number(v))}
              options={productivityOptions}
            />
            <RadioGroup
              label="Enthusiasm"
              initialValue={enthusiasm.toString()}
              onChange={v => setEnthusiasm(Number(v))}
              options={enthusiasmOptions}
            />
            <RadioGroup
              label="Existing data"
              initialValue={discard.toString()}
              onChange={v => setDiscard(v === "true")}
              options={discardOptions}
            />
          </div>
        </DialogBody>
        <DialogFooter>
          <Button onClick={onCancel}>Cancel</Button>
          <Button intent={discard ? "danger" : "primary"} onClick={onConfirm}>
            {discard ?
              weeks ?
                "Replace ALL data with dummy data"
              : "Delete everything"
            : "OK"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

type Props = {
  contacts: Contact[]
  defaultOpen: boolean
  destroyAll(): void
  add(done: DoneEntryInput): void
  onClose?(): void
}
