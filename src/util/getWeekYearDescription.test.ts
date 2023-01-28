import { LocalDate } from "@js-joda/core"
import { getWeekYearDescription } from "./getWeekYearDescription"

describe("getWeekYearDescription", () => {
    const testCase = (startOfWeek: string, endOfWeek: string, expected: string): void => {
        const actual = getWeekYearDescription(LocalDate.parse(startOfWeek), LocalDate.parse(endOfWeek))
        return expect(actual).toEqual(expected)
      }
    const testCaseThrow = (startOfWeek: string, endOfWeek: string): void => {
        return expect(() => { getWeekYearDescription(LocalDate.parse(startOfWeek), LocalDate.parse(endOfWeek))}).toThrowError()
      }
      describe("Wrong range of dates for a week throws error", () => {
         test.each([
           /* Same day range */ ["2023-01-01", "2023-01-01"],
           /* Only 2 days range */ ["2023-01-01", "2023-01-02"],
           /* Only 3 days range */ ["2023-01-01", "2023-01-03"],
           /* Only 4 days range */ ["2023-01-01", "2023-01-04"],
           /* Only 5 days range */ ["2023-01-01", "2023-01-05"],
           /* Only 6 days range */ ["2023-01-01", "2023-02-06"],
           /* More than 7 days range */ ["2023-01-01", "2023-01-08"],
           /* Big days range */ ["2023-01-01", "2023-02-01"],
         ])("%s to %s", testCaseThrow)
      })
      describe("straddling weeks of January 2023 month", () => {
        test.each([
          /* 1st week */ ["2023-01-01", "2023-01-07", "January 2023"],
          /* 2nd week */ ["2023-01-08", "2023-01-14", "January 2023"],
          /* 3rd week */ ["2023-01-15", "2023-01-21", "January 2023"],
          /* 4th week */ ["2023-01-22", "2023-01-28", "January 2023"],
          /* 5th week - Part Jan Part Feb */ ["2023-01-29", "2023-02-04", "Jan - Feb 2023"],
        ])("%s to %s", testCase)
      })
      describe("Weeks that touch two months return [MMM] - [MMM] [YYYY] format", () => {
        test.each([
          /* Last week Jan 2022 */ ["2022-01-30", "2022-02-05", "Jan - Feb 2022"],
          /* Last week Jan 2023 */ ["2023-01-29", "2023-02-04", "Jan - Feb 2023"],
          /* Last week Feb 2023*/ ["2023-02-26", "2023-03-04", "Feb - Mar 2023"],
          /* Last week Mar 2023*/ ["2023-03-26", "2023-04-01", "Mar - Apr 2023"],
          /* Last week Apr 2023 */ ["2023-04-30", "2023-05-06", "Apr - May 2023"],
          /* Last week May 2023 */ ["2023-05-28", "2023-06-03", "May - Jun 2023"],
          /* Last week Jun 2023 */ ["2023-06-25", "2023-07-01", "Jun - Jul 2023"],
          /* Last week Jul 2023 */ ["2023-07-30", "2023-08-05", "Jul - Aug 2023"],
          /* Last week Aug 2023 */ ["2023-08-27", "2023-09-02", "Aug - Sep 2023"],
          /* Last week Sep 2022 */ ["2022-09-25", "2022-10-01", "Sep - Oct 2022"],
          /* Last week Sep 2024 */ ["2024-09-29", "2024-10-05", "Sep - Oct 2024"],
          /* Last week Oct 2023 */ ["2023-10-29", "2023-11-04", "Oct - Nov 2023"],
          /* Last week Nov 2023 */ ["2023-11-26", "2023-12-02", "Nov - Dec 2023"],
        ])("%s to %s", testCase)
      })
      describe("Last weeks of December that touch January other year return [MMM] [YYYY] - [MMM] [YYYY] new year format", () => {
        test.each([
          /* Last week Dec 2021 */ ["2021-12-26", "2022-01-01", "Dec 2021 - Jan 2022"],
          /* Last week Dec 2023 */ ["2023-12-31", "2024-01-06", "Dec 2023 - Jan 2024"],
        ])("%s to %s", testCase)
      })

})