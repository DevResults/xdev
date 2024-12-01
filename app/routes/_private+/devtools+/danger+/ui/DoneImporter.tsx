import { Button } from "@ui/button"
import { Effect as E, pipe } from "effect"
import { $ } from "lib/Effect"
import { useState } from "react"
import { ContactCollection, ProvidedContacts, type Contact } from "schema/Contact"
import { type DoneEntry, type DoneEntryInput } from "schema/DoneEntry"
import { csvToDoneEntries } from "lib/csvToDoneEntries"

export const DoneImporter = ({ contacts = [], add = () => {} }: Props) => {
  const [importData, setImportData] = useState("")
  const [errors, setErrors] = useState<Error[]>([])
  const [dones, setDones] = useState<DoneEntry[]>([])

  const decode = (csv: string) =>
    pipe(
      csv, //
      csvToDoneEntries,
      E.provideService(ProvidedContacts, new ContactCollection(contacts)),
      $,
    )

  const onImportDataChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const csv = event.target.value
    setImportData(csv)
    const [errors, dones] = decode(csv)
    setErrors(errors)
    setDones(dones)
  }

  const onImport = () => {
    for (const d of dones) add(d)
  }

  return (
    <>
      <div className="">
        <div>
          <textarea
            className="relative z-10 block w-full rounded-md border p-2 font-mono text-xs"
            value={importData}
            onChange={onImportDataChange}
            rows={20}
            cols={200}
            placeholder={[
              "Enter comma-delimited entries, one per line in this format: ",
              "contactId,date,content ",
              "Example: ",
              "brent,2023-01-27,Added feature X",
            ].join("\n")}
          ></textarea>
        </div>
        <div className="-mt-1 mb-2 rounded-md rounded-t-none border border-t-0 bg-neutral-50 p-2 pt-3">
          {errors.length > 0 ?
            <div className="text-sm">
              <div className="flex flex-row gap-1 ">
                <IconExclamationCircleFilled className="text-lg text-danger" />
                <p>Can't import &mdash; check these lines:</p>
              </div>
              <ul>
                {errors.map((e, i) => (
                  <li key={i}>{e.message}</li>
                ))}
              </ul>
            </div>
          : dones.length > 0 ?
            <div className="flex flex-row gap-1 text-sm">
              <IconCircleCheckFilled className="text-lg text-success" />
              <p>{dones.length} dones will be imported.</p>
            </div>
          : null}
        </div>
      </div>
      <div className="flex flex-row gap-2">
        <Button
          onClick={onImport}
          intent="danger"
          disabled={dones.length === 0 || errors.length > 0}
        >
          Replace ALL dones with imported data
        </Button>
      </div>
    </>
  )
}

type Props = {
  defaultOpen: boolean
  contacts: Contact[]
  add(done: DoneEntryInput): void
}
