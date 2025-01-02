import { cx } from "lib/cx"
import { formatDuration } from "lib/formatDuration"
import type { ReactNode } from "react"
import { type Contact } from "schema/Contact"
import { type TimeEntry } from "schema/TimeEntry"

/**
 * Displays a read-only TimeEntry
 */
export function TimeEntryDisplay({ className = "", timeEntry }: Props) {
  if (timeEntry === undefined) return null

  const { client, project, duration, description } = timeEntry

  return (
    <li
      className={cx(
        "block h-full w-full resize-none overflow-hidden break-words rounded-md p-1",
        "text-sm font-normal leading-tight",
        "bg-neutral-100",
        "focus:outline-none",
        className,
      )}
    >
      <div className="flex flex-row flex-wrap gap-x-2 gap-y-1 p-1">
        {/* duration */}
        <Badge icon={<IconStopwatch />} className="bg-neutral-200 font-bold">
          {formatDuration(duration)}
        </Badge>
        {/* project */}
        <Badge
          icon={<IconClipboard />}
          className="uppercase text-white"
          style={{ backgroundColor: project.color }}
        >
          {project.code}
          {project.subCode ?
            <>
              <span className="inline-block px-px">:</span>
              {project.subCode}
            </>
          : null}
        </Badge>
        {/* client */}
        {client ?
          <Badge icon={<IconMoodSmile />} className="uppercase">
            {client.code}
          </Badge>
        : null}
      </div>
      <div className="p-1">{description}</div>
    </li>
  )
}

export function Badge({
  icon,
  className,
  style = {},
  children,
}: {
  icon: ReactNode
  className?: string
  style?: React.CSSProperties
  children: ReactNode
}) {
  return (
    <span
      className={cx(
        "flex flex-row items-center gap-px whitespace-nowrap rounded px-2 py-1",
        "text-2xs leading-none text-neutral-500",
        className,
      )}
      style={style}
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
