import { LocalDate } from "@js-joda/core"
import { useState } from "react"

import { Button } from "."
import { useDones } from "../hooks"
import { USERS } from "../users"
import { dummyData, randomElement } from "../util"

export const DoneGenerator = ({}) => {
  const [showImporter, setShowImporter] = useState(false)
  const { destroyAll, addForUser } = useDones()

  // TODO: make these options
  const weeks = 4
  const productivity = 1
  const clearDonesFirst = true
  const likePropensity = 0.05

  const N = weeks * 7 * productivity * USERS.length

  const generateDones = () => {
    if (clearDonesFirst) destroyAll()
    for (let i = 0; i < N; i++) {
      const { userId } = randomElement(USERS)

      const date = getRandomWorkday(weeks)

      const content = randomElement(dummyData)

      const likes = USERS.map(u => u.userId).filter(
        () => Math.random() < likePropensity
      )
      addForUser(content, date, userId, likes)
    }
  }

  return (
    <div>
      {!showImporter && (
        <Button size="xs" color="white" onClick={() => setShowImporter(true)}>
          Generate data
        </Button>
      )}
      {showImporter && (
        <div className="text-sm py-2 space-y-2">
          <p>Generate {N} dones</p>
          <p>For the last {weeks} weeks</p>
          <p>Clear existing dones first: {clearDonesFirst.toString()}</p>
          <p className="space-x-2">
            <Button
              size="xs"
              color="white"
              onClick={() => setShowImporter(false)}
            >
              Cancel
            </Button>
            <Button size="xs" color="primary" onClick={generateDones}>
              Generate
            </Button>
          </p>
        </div>
      )}
    </div>
  )
}

/** choose a random workday in the last n weeks */
const getRandomWorkday = (weeks: number): LocalDate => {
  const now = LocalDate.now()
  const days = weeks * 7
  const date = now.minusDays(Math.floor(Math.random() * days))
  return isWeekend(date) ? getRandomWorkday(weeks) : date
}

/** does the given date fall on a weekend? */
const isWeekend = (date: LocalDate) => {
  const dayOfWeek = date.dayOfWeek().value()
  return dayOfWeek === 6 || dayOfWeek === 7
}
