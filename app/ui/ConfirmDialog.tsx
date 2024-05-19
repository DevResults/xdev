import { Button } from "@ui/button"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@ui/dialog"
import { useEffect, useState } from "react"

export function ConfirmDialog({
  onConfirm = () => {},
  onCancel = () => {},
  title = "Are you sure?",
  body = "Press 'Ok' to confirm",
  intent = "primary",
  defaultOpen = false,
}: Props) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  useEffect(() => {
    setIsOpen(defaultOpen)
  })

  return (
    <Dialog
      open={isOpen}
      onOpenChange={open => {
        setIsOpen(open)
      }}
    >
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col space-y-4">
            <p>{body}</p>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button
            intent="neutral"
            size="md"
            onClick={() => {
              onCancel()
              setIsOpen(false)
            }}
          >
            Cancel
          </Button>
          <Button
            intent={intent}
            size="md"
            onClick={() => {
              onConfirm()
              setIsOpen(false)
            }}
          >
            Ok
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export type Props = {
  onConfirm?: () => void
  onCancel?: () => void
  title?: string
  body?: string
  intent?: "primary" | "danger" | "neutral"
  defaultOpen?: boolean
}
