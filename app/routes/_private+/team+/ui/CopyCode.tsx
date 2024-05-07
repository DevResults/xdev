import { Button } from "@ui/button"
import clipboard from "clipboardy"
import { cx } from "lib/cx"
import { useState } from "react"

type Props = {
  label?: string
  labelAfter?: string
  code: string
}

export const CopyCode = ({ label = "Copy", labelAfter = "Copied", code }: Props) => {
  const [copied, setCopied] = useState(false)
  return (
    <div
      title={label}
      className={cx(
        "flex cursor-pointer flex-row rounded-md",
        "has-[:focus]:ring-2 has-[:focus]:ring-neutral-100 has-[:focus]:ring-offset-0",
      )}
      onClick={async e => {
        e.stopPropagation()
        await clipboard.write(code)
        const button = e.target as HTMLButtonElement
        button.blur()
        setCopied(true)
      }}
    >
      <pre
        className={cx(
          "flex-grow overflow-hidden whitespace-nowrap",
          "rounded-md rounded-r-none border border-r-0 border-neutral-300 bg-neutral-100  ",
          "flex p-2 text-xs text-black",
        )}
        children={code}
      />
      <Button
        intent={copied ? "success" : "neutral"}
        className="rounded-l-none focus:outline-none focus:ring-0 focus:ring-offset-0"
        children={
          copied ?
            <>
              <IconClipboardCheck className="size-5 animate-celebrate" />
              {labelAfter}
            </>
          : <>
              <IconClipboard className="size-5" />
              {label}
            </>
        }
        title={copied ? labelAfter : label}
      />
    </div>
  )
}
