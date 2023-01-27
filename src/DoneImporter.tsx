import { LocalDate } from "@js-joda/core"
import { useState } from "react"
import { Button } from "./Button"
import { useDones } from "./hooks/useDones"
import { USERS } from "./users"

export const DoneImporter = ({}) => {
  const [showImporter, setShowImporter] = useState(false)
  const [importData, setImportData] = useState("")
  const [importMessage, setImportMessage] = useState("")
  const { addForUser } = useDones()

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
      let parsedDate: LocalDate
      try {
        parsedDate = LocalDate.parse(date)
      } catch (error) {
        console.log(`Skipping entry with invalid date: ${date}`)
        continue
      }
      if (!content) {
        console.log(`Skipping entry with empty content: ${userId} ${date}`)
        continue
      }
      addForUser(content, parsedDate, userId)
      importCount++
    }
    setImportMessage(`Imported ${importCount} dones`)
  }

  return (
    <div>
      <Button
        size="xs"
        color="white"
        className="my-3"
        onClick={() => {
          setImportMessage("")
          setImportData("")
          setShowImporter(!showImporter)
        }}
      >
        Import dones
      </Button>
      {showImporter && (
        <div>
          <textarea
            className="p-1"
            value={importData}
            onChange={onImportDataChange}
            rows={20}
            cols={200}
            placeholder="Enter comma-delimited entries, one per line in this format: &#10; userId,date,content &#10; Example: &#10; brent,2023-01-27,Added feature X"
          ></textarea>
          <br />
          <Button onClick={importDones}>Import</Button>
          {importMessage && <span className="ml-3">{importMessage}</span>}
        </div>
      )}
    </div>
  )
}
