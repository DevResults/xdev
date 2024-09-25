import { Button } from "@ui/button"
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@ui/dialog"
import { LocalDate } from "@js-joda/core"
import { parse } from "csv-parse/sync"
import { useState } from "react"
import { type Contact } from "types/types"
import { type UserId } from "schema/User"
import { type CreateDoneEntry } from "../schema/DoneEntry"

export const DoneImporter = ({
  defaultOpen = false,
  contacts = [],
  add = () => {},
  onClose = () => {},
}: Props) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const [importData, setImportData] = useState("")
  const [errors, setErrors] = useState<Error[]>([])
  const [dones, setDones] = useState<CreateDoneEntry[]>([])

  const onImportDataChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const csv = event.target.value
    setImportData(csv)
    try {
      const donesAndErrors = csvToDones(csv)
      setErrors(donesAndErrors.filter(d => d instanceof Error))
      setDones(donesAndErrors.filter(d => !(d instanceof Error)) as CreateDoneEntry[])
    } catch {
      setErrors([])
      setDones([])
    }
  }

  const csvToDones = (csv: string) => {
    const userLookup = {
      _map: new Map<string, string>(contacts.map(c => [c.firstName.toLowerCase(), c.userId])),
      getId(name: string) {
        if (this._map.has(name)) {
          return this._map.get(name)
        }

        return new Error(`Expected one of ${[...this._map.keys()].join(", ")}`)
      },
    }

    const parsed = parse(csv, {
      columns: ["userId", "date", "content", "likes", false, "rest"],
      skip_empty_lines: true,
      relax_column_count: true, // we provide our own column mismatch errors
      rtrim: true,
      ltrim: true,
    }) as Array<ParsedEntry & { rest: string }>

    return parsed.map((d, i) => {
      const line = i + 1
      // check userId
      const userId = userLookup.getId(d.userId)
      if (typeof userId !== "string") {
        return new Error(`[Line ${line}] Invalid user: ${d.userId}. ${userId?.message}}`)
      }

      // check date
      try {
        LocalDate.parse(d.date)
      } catch {
        return new Error(`[Line ${line}] Invalid date: ${d.date}`)
      }

      // check content
      if (!d.content) return new Error(`[Line ${line}] Empty content`)

      // check likes (empty is fine)
      let likes: UserId[] = []
      if (d.likes) {
        try {
          likes = JSON.parse(d.likes) as UserId[]
        } catch {
          return new Error(`[Line ${line}] Likes should be a stringified array of users`)
        }

        for (const [i, user] of likes.entries()) {
          const userId = userLookup.getId(user)
          if (typeof userId === "string") {
            likes[i] = userId as UserId
          } else {
            return new Error(`[Line ${line}] Invalid likes user: ${user}. ${userId?.message}}`)
          }
        }
      }

      // barf if the record is too long
      if (d.rest) {
        return new Error(
          `[Line ${line}] Too many fields... make sure you quote content with commas`,
        )
      }

      return {
        userId: userId as UserId,
        date: LocalDate.parse(d.date),
        content: d.content,
        likes,
      }
    })
  }

  const onImport = () => {
    for (const d of dones) add(d)
    setIsOpen(false)
    onClose()
  }

  const onCancel = () => {
    setIsOpen(false)
    onClose()
  }

  return (
    <>
      <Dialog
        open={isOpen}
        onOpenChange={open => {
          if (!open) onClose()
          setIsOpen(open)
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Import data</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <div className="flex flex-col space-y-4">
              <textarea
                className="block w-full border p-2 font-mono text-xs"
                value={importData}
                onChange={onImportDataChange}
                rows={20}
                cols={200}
                placeholder="Enter comma-delimited entries, one per line in this format: &#10;userId,date,content &#10;&#10;Example: &#10;brent,2023-01-27,Added feature X"
              ></textarea>
              <span className="ml-3">
                {errors.length > 0 ?
                  <>
                    <p>⚠️ These lines can't be imported:</p>
                    <ul>
                      {errors.map((e, i) => (
                        <li key={i}>{e.message}</li>
                      ))}
                    </ul>
                  </>
                : dones.length > 0 ?
                  <p>✅ {dones.length} dones will be imported.</p>
                : null}
              </span>
            </div>
          </DialogBody>
          <DialogFooter>
            <Button onClick={onCancel}>Cancel</Button>
            <Button
              onClick={onImport}
              intent="primary"
              disabled={dones.length === 0 || errors.length > 0}
            >
              Import
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

type ParsedEntry = {
  userId: string
  date: string
  content: string
  likes: string
}

type Props = {
  defaultOpen: boolean
  contacts: Array<Pick<Contact, "userId" | "firstName">>
  add(done: CreateDoneEntry): void
  onClose?(): void
}
