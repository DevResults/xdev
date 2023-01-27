import { LocalDate } from "@js-joda/core"
import { formatDate } from "./util/formatDate"

export const WeeklyHeading =({ endOfWeek }: WeeklyHeadingProps) => {
    return (
        <div>
            <h1>Week ending</h1>
            <h2>{formatDate(endOfWeek, "MMMM d")}</h2>
        </div>
    )
}

interface WeeklyHeadingProps {
    endOfWeek: LocalDate
}