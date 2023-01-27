import { useState } from "react"
import { Button } from "./Button"

export const DoneImporter = ({}) => {
  const [showImporter, setShowImporter] = useState(false)
  const [importData, setImportData] = useState("")

  function onImportDataChange(event: React.ChangeEvent<HTMLTextAreaElement>) {
    setImportData(event.target.value)
  }

  function importDones() {
    console.log(importData)
  }

  return (
    <div>
      <Button
        size="xs"
        color="white"
        onClick={() => setShowImporter(!showImporter)}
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
          ></textarea>
          <br />
          <Button onClick={importDones}>Import</Button>
        </div>
      )}
    </div>
  )
}
