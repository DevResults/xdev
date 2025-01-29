import { DayOfWeek, LocalDate, TemporalAdjusters } from "@js-joda/core"
import { cx } from "lib/cx"
import { $ } from "lib/Effect"
import { formatDate } from "lib/formatDate"
import { formatDateRange } from "lib/formatDateRange"
import { getSunday } from "lib/getSunday"
import { isCompleteWeek } from "lib/isCompleteWeek"
import { rankItems } from "lib/rankItems"
import { sum } from "lib/sum"
import { Fragment } from "react/jsx-runtime"
import type { ContactId, ExtendedContact } from "schema/Contact"
import type { ContactCollection } from "schema/ContactCollection"
import type { TimeEntryCollection } from "schema/TimeEntryCollection"
import { Avatar } from "./Avatar"

export const HoursReport = ({ year, contacts, timeEntries }: Props) => {
  const entries = $(timeEntries.findBy("year", year))
  const allContacts = $(contacts.all())
  const reportingContacts = allContacts.filter(c => entries.some(e => e.contactId === c.id))

  const weeks = getSundaysForYear(year)

  const isPast = (week: LocalDate) => week.minusDays(1).isBefore(LocalDate.now())
  const isFirstOfMonth = (week: LocalDate) => week.dayOfMonth() <= 7

  // How many weeks have there been this year?
  const weeksToDate = weeks.filter(isPast).length

  const minutesByWeekByContact = new Map(
    reportingContacts.map(contact => [
      contact.id, // key
      new Map(
        weeks.map(week => [
          String(week), // key
          sum(
            entries
              .filter(({ date }) => getSunday(date).equals(week)) // for this week
              .filter(({ contactId }) => contactId === contact.id) // for this contact
              .map(entry => entry.duration), // sum of duration
          ),
        ]),
      ),
    ]),
  )

  const getMinutes = (contactId: ContactId, week: LocalDate) =>
    minutesByWeekByContact.get(contactId)?.get(String(week)) ?? 0

  const completionByWeek = new Map(
    weeks.map(week => [
      String(week),
      reportingContacts.every(({ id }) => isCompleteWeek(getMinutes(id, week))),
    ]),
  )

  const completionScores = reportingContacts.map(({ id }) => ({
    id,
    score: weeks.filter(week => isCompleteWeek(getMinutes(id, week)) && isPast(week)).length,
  }))

  const completionByContact = new Map(completionScores.map(({ id, score }) => [id, score]))

  const rankByShame = rankItems(completionScores)

  const shameIcon = (id: ContactId) =>
    weeksToDate - completionByContact.get(id)! < 3 ?
      null // no shame if only 1-2 weeks behind
    : rankByShame.get(0)?.includes(id) ?
      <IconMoodWrrrFilled className="text-danger" /> // last place
    : rankByShame.get(1)?.includes(id) ?
      <IconMoodConfuzed className="text-danger" /> // next-to-last place
    : null

  const completeIcon = <IconDiscountCheckFilled className="text-success" />
  const weekCompleteIcon = <IconCircleCheckFilled className="text-success" />
  const weekPartialIcon = <IconCircleCheck className="text-neutral-300" />
  const weekEmptyIcon = <IconCircle className="text-neutral-300" />

  const completeWeeks = [...completionByWeek.values()].filter(Boolean).length

  return (
    <div
      className={cx(
        "grid text-sm",
        "*:flex *:min-h-8 *:items-center *:border-b *:py-1", // common styles for all cells
      )}
      style={{
        gridTemplateColumns: `minmax(auto,4em) minmax(auto,4em) minmax(6em,10em) repeat(${weeks.length}, minmax(.8em,1.3em))`,
      }}
    >
      {/* Header row with dates */}
      <div className="col-span-3 border-b-2 border-black"></div>
      {weeks.map(week => {
        return (
          <div key={week.toString()} className={cx("border-b-2 border-b-black")}>
            {isFirstOfMonth(week) && <span className="font-serif">{formatDate(week, "MMM")}</span>}
          </div>
        )
      })}

      {/* Data rows */}
      {reportingContacts.map(contact => {
        const { id, firstName } = contact
        const completeWeeks = completionByContact.get(id)!
        const allWeeksComplete = completeWeeks >= weeksToDate
        return (
          <Fragment key={id}>
            {/* Overall completion by contact */}
            <div className={cx(shameIcon(id) ? "font-semibold text-danger" : "text-neutral")}>
              <div
                className={cx("w-full text-right text-xs")}
                title={`${completeWeeks}/${weeksToDate} complete weeks this year`}
              >
                {asPercentage(completeWeeks, weeksToDate)}
              </div>
            </div>

            {/* Badge or shame icon  */}
            <div>
              <div className="w-full *:m-auto ">
                {allWeeksComplete ? completeIcon : shameIcon(id)}
              </div>
            </div>

            {/* Avatar & name */}
            <div className="gap-2">
              <Avatar contact={contact} size="2xs" />
              {firstName}
            </div>

            {/* Completion by week */}
            {weeks.map(week => {
              const minutes = getMinutes(id, week)
              const hours = Math.round(minutes / 60)

              const isComplete = isCompleteWeek(minutes)
              const isPartial = minutes > 0
              const isFuture = !isPast(week)

              const dateRange = formatDateRange(week, week.plusDays(6), {
                monthFormat: "short",
                includeYear: false,
              })

              const title = `${dateRange}: ${hours} hrs`
              return (
                <div
                  key={week.toString()}
                  title={title}
                  className={cx(
                    `text-neutral-200`,
                    isFirstOfMonth(week) && "border-l border-l-neutral-100",
                    isFuture && "bg-neutral-50",
                  )}
                  style={{ containerName: "cell", containerType: "size" }}
                >
                  <div className="bg-yellow ] w-full *:m-auto *:size-[90%]">
                    {isComplete ?
                      weekCompleteIcon
                    : isPartial ?
                      weekPartialIcon
                    : !isFuture && weekEmptyIcon}
                  </div>
                </div>
              )
            })}
          </Fragment>
        )
      })}

      {/* Overall completion by week */}
      <div className="border-t border-t-black ">
        <div
          className="w-full text-right font-semibold"
          title={`${completeWeeks}/${weeksToDate} complete weeks this year`}
        >
          {asPercentage(completeWeeks, weeksToDate)}
        </div>
      </div>
      <div className="border-t border-t-black"></div>
      <div className="border-t border-t-black font-semibold">Overall</div>
      {weeks.map(week => {
        const isComplete = completionByWeek.get(String(week))
        const isFuture = week.isAfter(LocalDate.now())
        return (
          <div
            key={week.toString()}
            className={cx(
              `border-t border-t-black text-neutral-200`,
              isFirstOfMonth(week) && "border-l border-l-neutral-100",
              isFuture && "bg-neutral-50",
            )}
          >
            <div className="w-full text-2xs *:m-auto *:size-[90%]">
              {isFuture ?
                null
              : isComplete ?
                weekCompleteIcon
              : weekEmptyIcon}
            </div>
          </div>
        )
      })}
    </div>
  )
}

type Props = {
  year: number
  timeEntries: TimeEntryCollection
  contacts: ContactCollection<ExtendedContact>
}

const getSundaysForYear = (year: number) => {
  const firstSunday = LocalDate.of(year, 1, 1).with(TemporalAdjusters.nextOrSame(DayOfWeek.SUNDAY))

  const sundays = []
  for (let d = firstSunday; d.year() === year; d = d.plusWeeks(1)) {
    sundays.push(d)
  }

  return sundays
}

const asPercentage = (num: number, total: number) => `${Math.round((num / total) * 100)}%`
