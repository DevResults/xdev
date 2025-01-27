import { $ } from "lib/Effect"
import { TimeEntryReport } from "lib/TimeEntryReport"
import type { ExtendedContact } from "schema/Contact"
import type { ContactCollection } from "schema/ContactCollection"
import type { TimeEntryCollection } from "schema/TimeEntryCollection"

export const HoursReport = ({ year, contacts, timeEntries }: Props) => {
  const yearTimeEntries = $(timeEntries.findBy("year", year))

  const report = new TimeEntryReport(yearTimeEntries)
  console.log(report)

  return (
    <div>
      {report.completeWeeks}

      {report.contactData.map(contactData => {
        const contact = $(contacts.find(contactData.contactId))
        return <div key={contact.id}>{contact.firstName}</div>
      })}
    </div>
  )
}

type Props = {
  year: number
  timeEntries: TimeEntryCollection
  contacts: ContactCollection<ExtendedContact>
}
