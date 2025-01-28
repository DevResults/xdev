import { LocalDate } from "@js-joda/core"
import { cx } from "lib/cx"
import { $ } from "lib/Effect"
import { formatDate } from "lib/formatDate"
import { getSunday } from "lib/getSunday"
import { isCompleteWeek } from "lib/isCompleteWeek"
import { sum } from "lib/sum"
import { TimeEntryReport } from "lib/TimeEntryReport"
import { Fragment } from "react/jsx-runtime"
import type { ExtendedContact } from "schema/Contact"
import type { ContactCollection } from "schema/ContactCollection"
import type { TimeEntryCollection } from "schema/TimeEntryCollection"

export const HoursReport = ({ year, contacts, timeEntries }: Props) => {
  const weeks = getSundaysForYear(year)
  console.log(weeks.map(String))

  const weeksByContact = $(contacts.all()).reduce<Record<string, Record<string, number>>>(
    (acc, contact) => {
      const entriesForContact = $(timeEntries.findBy("contact", contact.id))
      return {
        ...acc,
        [contact.id]: Object.fromEntries(
          weeks.map(week => {
            const totalMinutes = sum(
              entriesForContact
                .filter(entry => getSunday(entry.date).equals(week))
                .map(entry => entry.duration),
            )
            return [week.toString(), totalMinutes]
          }),
        ),
      }
    },
    {},
  )

  const entriesForYear = $(timeEntries.findBy("year", year))

  const report = new TimeEntryReport(entriesForYear)
  const reportingContacts = $(contacts.all()) //
    .filter(({ id }) => report.contactData.some(d => d.contactId === id))

  return (
    <div className="p-4">
      <div className="mb-4">
        Complete weeks: {report.completeWeeks} / {report.weeks.length}
      </div>
      <div
        className="grid text-sm"
        style={{
          gridTemplateColumns: `minmax(4em, auto) repeat(${weeks.length}, 1.7em)`,
        }}
      >
        {/* Header row with dates */}
        <div className="border-b-2 border-black"></div>
        {weeks.map(week => {
          const showMonth = week.dayOfMonth() <= 7

          return (
            <div key={week.toString()} className="border-b-2 border-black text-center">
              {showMonth && <span className="font-semibold">{formatDate(week, "MMM")}</span>}
              <br />
              {formatDate(week, "d")}
            </div>
          )
        })}

        {/* Data rows */}
        {reportingContacts.map(({ id, firstName }) => {
          return (
            <Fragment key={id}>
              <div className="overflow-hidden border-b py-1 font-semibold">{firstName}</div>
              {weeks.map(week => {
                const minutes = weeksByContact[id][week.toString()]
                const isComplete = isCompleteWeek(minutes)
                const isPartial = minutes > 0
                const isFuture = week.isAfter(LocalDate.now())
                return (
                  <div
                    key={week.toString()}
                    className={cx(
                      `border-b py-1 text-center text-neutral-200`,
                      isFuture && "bg-neutral-50",
                    )}
                  >
                    {isComplete ?
                      <IconCircleCheck className="m-auto text-success-500" />
                    : isPartial ?
                      <IconCircleDot className="m-auto text-warning-500" />
                    : ""}
                  </div>
                )
              })}
            </Fragment>
          )
        })}
      </div>
    </div>
  )
}

type Props = {
  year: number
  timeEntries: TimeEntryCollection
  contacts: ContactCollection<ExtendedContact>
}

const getSundaysForYear = (year: number) => {
  const firstSunday = getSunday(LocalDate.of(year, 1, 7))

  const sundays = []
  for (let d = firstSunday; d.year() === year; d = d.plusDays(7)) {
    sundays.push(d)
  }

  return sundays
}
