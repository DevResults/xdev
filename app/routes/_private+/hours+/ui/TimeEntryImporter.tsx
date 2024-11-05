// import { Button } from "@ui/button"
// import {
//   Dialog,
//   DialogBody,
//   DialogContent,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@ui/dialog"
// import { useState } from "react"
// import { csvToTimeEntries } from "../lib/csvToTimeEntries"
// import type { TimeEntry } from "schema/TimeEntry"

// export const TimeEntryImporter = ({
//   defaultOpen = false,
//   clients = [],
//   contacts = [],
//   projects = [],
//   add = () => {},
//   onClose = () => {},
// }: Props) => {
//   const [isOpen, setIsOpen] = useState(defaultOpen)
//   const [importData, setImportData] = useState("")
//   const [errors, setErrors] = useState<Error[]>([])
//   const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([])

//   const onImportDataChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
//     const csv = event.target.value
//     setImportData(csv)
//     try {
//       const entriesAndErrors = csvToTimeEntries(csv)
//       setTimeEntries(entriesAndErrors.filter(d => !(d instanceof Error)) as TimeEntry[])
//     } catch {
//       setErrors([])
//       setTimeEntries([])
//     }
//   }

//   const getTotalHours = () => {
//     const totalMins = timeEntries.reduce((total, entry) => total + entry.durationMins, 0)
//     return (totalMins / 60).toFixed(1)
//   }

//   const onImport = () => {
//     for (const d of timeEntries) add(d)
//     setIsOpen(false)
//     onClose()
//   }

//   const onCancel = () => {
//     setIsOpen(false)
//     onClose()
//   }

//   return (
//     <>
//       <Dialog
//         open={isOpen}
//         onOpenChange={open => {
//           if (!open) onClose()
//           setIsOpen(open)
//         }}
//       >
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Import data</DialogTitle>
//           </DialogHeader>
//           <DialogBody>
//             <div className="flex flex-col space-y-4">
//               <textarea
//                 className="block w-full border p-2 font-mono text-xs"
//                 value={importData}
//                 onChange={onImportDataChange}
//                 rows={20}
//                 cols={200}
//                 placeholder="Enter comma-delimited entries, one per line in this format: &#10;userId,date,duration,project,client,description &#10;&#10;Example: &#10;brent,2023-01-27,1.4,Tech Wealth: Bug Fixing,,Fixed data table import error"
//               ></textarea>
//               <span className="ml-3">
//                 {errors.length > 0 ?
//                   <>
//                     <p>⚠️ These lines can't be imported:</p>
//                     <ul>
//                       {errors.map((e, i) => (
//                         <li key={i}>{e.message}</li>
//                       ))}
//                     </ul>
//                   </>
//                 : timeEntries.length > 0 ?
//                   <p>
//                     ✅ {timeEntries.length} time entries ({getTotalHours()} hrs) will be imported
//                   </p>
//                 : null}
//               </span>
//             </div>
//           </DialogBody>
//           <DialogFooter>
//             <Button onClick={onCancel}>Cancel</Button>
//             <Button
//               onClick={onImport}
//               intent="primary"
//               disabled={timeEntries.length === 0 || errors.length > 0}
//             >
//               Import
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>
//     </>
//   )
// }

// type Props = {
//   defaultOpen: boolean
//   clients: Array<Pick<Client, "id" | "code">>
//   contacts: Array<Pick<Contact, "userId" | "firstName">>
//   projects: Array<Pick<Project, "id" | "code" | "requiresClient">>
//   add(entry: TimeEntry): void
//   onClose?(): void
// }
