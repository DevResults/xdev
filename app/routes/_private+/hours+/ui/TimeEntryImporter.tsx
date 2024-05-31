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
import { type Client, type Contact, type Project, type TimeEntry } from "types/types"

export const TimeEntryImporter = ({
  defaultOpen = false,
  clients = [],
  contacts = [],
  projects = [],
  add = () => {},
  onClose = () => {},
}: Props) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  const [importData, setImportData] = useState("")
  const [errors, setErrors] = useState<Error[]>([])
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([])

  const onImportDataChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const csv = event.target.value
    setImportData(csv)
    try {
      const entriesAndErrors = csvToTimeEntries(csv)
      setErrors(entriesAndErrors.filter(d => d instanceof Error) as Error[])
      setTimeEntries(entriesAndErrors.filter(d => !(d instanceof Error)) as TimeEntry[])
    } catch {
      setErrors([])
      setTimeEntries([])
    }
  }

  const csvToTimeEntries = (csv: string) => {
    const userLookup = {
      _map: new Map<string, string>(contacts.map(c => [c.firstName.toLowerCase(), c.userId])),
      getId(name: string) {
        if (this._map.has(name)) {
          return this._map.get(name)
        }

        return new Error(`Expected one of ${[...this._map.keys()].join(", ")}`)
      },
    }

    const projectLookup = {
      _map: new Map<string, Pick<Project, "id" | "code" | "requiresClient">>(
        projects.map(c => [c.code.toLowerCase(), c]),
      ),
      getId(name: string) {
        if (this._map.has(name.toLocaleLowerCase())) {
          return this._map.get(name.toLocaleLowerCase())
        }

        return new Error(`Unknown project code "${name}"`)
      },
    }

    const clientLookup = {
      _map: new Map<string, string>(clients.map(c => [c.code.toLowerCase(), c.id])),
      getId(name: string) {
        if (this._map.has(name.toLocaleLowerCase())) {
          return this._map.get(name.toLocaleLowerCase())
        }

        return new Error(`Unknown client code "${name}"`)
      },
    }

    const parsed = parse(csv, {
      columns: ["userId", "date", "durationMins", "projectId", "clientId", "description", "rest"],
      skip_empty_lines: true,
      relax_column_count: true, // we provide our own column mismatch errors
      rtrim: true,
      ltrim: true,
    }) as Array<Omit<TimeEntry, "documentId"> & { rest: string }>

    return parsed.map((d, i) => {
      const line = i + 1
      // check userId
      const userId = userLookup.getId(d.userId)
      if (typeof userId === "string") {
        d.userId = userId
      } else {
        return new Error(`[Line ${line}] Invalid user: ${d.userId}. ${userId?.message}}`)
      }

      // check date
      try {
        LocalDate.parse(d.date)
      } catch {
        return new Error(`[Line ${line}] Invalid date: ${d.date}`)
      }

      // check duration
      if (!d.durationMins) return new Error(`[Line ${line}] Empty duration`)
      // convert decimal hours into minutes (e.g. 1.5h -> 90m)
      const hours = Math.floor(d.durationMins) * 60
      const mins = (d.durationMins % 1) * 60
      d.durationMins = mins + hours

      // check client if one was provided
      if (d.clientId) {
        const clientId = clientLookup.getId(d.clientId)
        if (typeof clientId === "string") {
          d.clientId = clientId
        } else {
          return new Error(`[Line ${line}] ${clientId?.message}`)
        }
      }

      // check project
      const project = projectLookup.getId(d.projectId)
      if (project instanceof Error) {
        return new Error(`[Line ${line}] ${project?.message}`)
      }

      d.projectId = project!.id
      if (project!.requiresClient && !d.clientId) {
        return new Error(
          `[Line ${line}] Project "${project!.code}" requires a client but none was provided`,
        )
      }

      // barf if the record is too long
      if (d.rest) {
        return new Error(
          `[Line ${line}] Too many fields... make sure you quote descriptions with commas`,
        )
      }

      return d
    })
  }

  const getTotalHours = () => {
    const totalMins = timeEntries.reduce((total, entry) => total + entry.durationMins, 0)
    return (totalMins / 60).toFixed(1)
  }

  const onImport = () => {
    for (const d of timeEntries) add(d)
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
                placeholder="Enter comma-delimited entries, one per line in this format: &#10;userId,date,duration,project,client,description &#10;&#10;Example: &#10;brent,2023-01-27,1.4,Tech Wealth: Bug Fixing,,Fixed data table import error"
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
                : timeEntries.length > 0 ?
                  <p>
                    ✅ {timeEntries.length} time entries ({getTotalHours()} hrs) will be imported
                  </p>
                : null}
              </span>
            </div>
          </DialogBody>
          <DialogFooter>
            <Button onClick={onCancel}>Cancel</Button>
            <Button
              onClick={onImport}
              intent="primary"
              disabled={timeEntries.length === 0 || errors.length > 0}
            >
              Import
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

type Props = {
  defaultOpen: boolean
  clients: Array<Pick<Client, "id" | "code">>
  contacts: Array<Pick<Contact, "userId" | "firstName">>
  projects: Array<Pick<Project, "id" | "code" | "requiresClient">>
  add(entry: TimeEntry): void
  onClose?(): void
}
