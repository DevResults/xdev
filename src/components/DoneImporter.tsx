import { LocalDate } from "@js-joda/core"
import { useState } from "react"

import { useDones } from "../hooks"
import { USERS } from "../users"
import { Button } from "./Button"
import { Dialog } from "./Dialog"

export const DoneImporter = ({ className = "" }: Props) => {
  const [isOpen, setIsOpen] = useState(false)
  const [importData, setImportData] = useState("")
  const [importMessage, setImportMessage] = useState("")
  const { add } = useDones()

  function onImportDataChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
    setImportData(event.target.value)
  }

  function importDones() {
    const userIds = new Set<string>(USERS.map(u => u.userId))
    let importCount = 0
    for (const line of importData.split("\n")) {
      if (!line) continue
      const [userId, date, ...rest] = line.split(",")
      const content = rest.join(",")
      if (!userIds.has(userId)) {
        console.log(`Skipping entry with invalid user: ${userId}`)
        continue
      }

      try {
        LocalDate.parse(date)
      } catch {
        console.log(`Skipping entry with invalid date: ${date}`)
        continue
      }

      if (!content) {
        console.log(`Skipping entry with empty content: ${userId} ${date}`)
        continue
      }

      add({ content, date, userId, likes: [] })
      importCount++
    }

    setImportMessage(`Imported ${importCount} dones`)
  }

  return (
    <>
      <Button
        size="xs"
        color="white"
        onClick={() => {
          console.log("clicked")
          setIsOpen(true)
        }}
      >
        Import data
      </Button>
      <Dialog
        isOpen={isOpen}
        title="Import data"
        confirmText="Done"
        onConfirm={() => {
          setIsOpen(false)
        }}
      >
        <div className="flex flex-col space-y-4">
          <textarea
            className="p-2 block border text-xs font-mono"
            value={importData}
            onChange={onImportDataChange}
            rows={20}
            cols={200}
            placeholder="Enter comma-delimited entries, one per line in this format: &#10;userId,date,content &#10;&#10;Example: &#10;brent,2023-01-27,Added feature X"
          ></textarea>
          <Button onClick={importDones}>Import</Button>
          {importMessage && <span className="ml-3">{importMessage}</span>}
        </div>
      </Dialog>
    </>
  )
}

type Props = {
  className?: string
}

// TODO: figure out how to show feedback after import within the dialog
