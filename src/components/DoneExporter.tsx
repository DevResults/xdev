import { useState } from "react"
import { json2csv } from "json-2-csv"
import { useDones } from "../hooks"
import { type DoneData } from "../types"
import { Button } from "./Button"
import { Dialog } from "./Dialog"

export const DoneExporter = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { all } = useDones()

  const onExport = async () => {
    const dones = await all()
    donesToCsv(dones)
  }

  const onCancel = () => {
    setIsOpen(false)
  }

  const donesToCsv = (dones: DoneData[]) => {
    const donesMapped = dones.map(
      ({ userId, date, content, likes, timestamp }) => ({
        userId,
        date,
        content,
        likes,
        timestamp,
      })
    )

    const csv = json2csv(donesMapped)

    downloadFile({
      data: csv,
      fileName: "dones.csv",
      fileType: "text/csv",
    })
  }

  const downloadFile = ({ data, fileName, fileType }: RequestFile) => {
    const blob = new Blob([data], { type: fileType })
    const a = document.createElement("a")
    a.download = fileName
    a.href = window.URL.createObjectURL(blob)
    const clickEvt = new MouseEvent("click", {
      view: window,
      bubbles: true,
      cancelable: true,
    })
    a.dispatchEvent(clickEvt)
    a.remove()
  }

  return (
    <>
      <button
        onClick={() => {
          setIsOpen(true)
        }}
      >
        Export Data
      </button>
      <Dialog
        isOpen={isOpen}
        title="Export data"
        onClose={onCancel}
        children={
          <div className="flex flex-col space-y-4">
            <label>Do you want to export all dones data?</label>
          </div>
        }
        buttons={
          <>
            <Button color="white" onClick={onCancel}>
              Cancel
            </Button>
            <Button onClick={onExport} color="primary">
              Export
            </Button>
          </>
        }
      />
    </>
  )
}

type RequestFile = {
  data: string
  fileName: string
  fileType: string
}
