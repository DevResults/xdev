import { cx } from "lib/cx"
import { type Contact, type ContactId } from "schema/Contact"
import { type TimeEntry } from "schema/TimeEntry"
import { Likes } from "./Likes"
import type { ReactNode } from "react"
import { formatDuration } from "../lib/formatDuration"

/**
 * Displays a read-only TimeEntry
 */
export function TimeEntryDisplay({ className = "", timeEntry, self }: Props) {
  if (timeEntry === undefined) return null

  const { client, project, duration, description } = timeEntry

  return (
    <li
      className={cx(
        "block h-full w-full resize-none overflow-hidden break-words rounded-md p-2",
        "text-sm font-normal leading-tight",
        "bg-neutral-100",
        "focus:outline-none",
        className,
      )}
    >
      <div className="flex flex-row flex-wrap gap-x-2 py-1 text-xs">
        <Badge icon={<IconStopwatch />} className="font-semibold">
          {formatDuration(duration)}
        </Badge>
        <Badge icon={<IconClipboard />} className="uppercase">
          {project.code}
          {project.subCode ?
            <>
              <span className="inline-block px-px">:</span>
              {project.subCode}
            </>
          : ""}
        </Badge>
        {client ?
          <Badge icon={<IconMoodSmile />} className="uppercase">
            {client.code}
          </Badge>
        : null}
      </div>
      <div>{description}</div>
    </li>
  )
}

export function Badge({
  icon,
  className,
  children,
}: {
  icon: ReactNode
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={cx(
        "flex flex-row items-center gap-px whitespace-nowrap",
        "text-2xs leading-none text-neutral-500",
        className,
      )}
    >
      <span className="">{icon}</span>
      <span className="">{children}</span>
    </span>
  )
}

type Props = {
  className?: string
  timeEntry: TimeEntry
  self: Contact
}
