import clipboard from "clipboardy"
import { useState } from "react"
import { button } from "ui/cva/button"
import { twMerge } from "tailwind-merge"

type Props = {
  label?: string
  labelAfter?: string
  code: string
}

export const CopyCode = ({ label = "Copy", labelAfter = "Copied", code }: Props) => {
  const [copied, setCopied] = useState(false)
  return (
    <div className="flex flex-row " onClick={() => setCopied(false)}>
      <pre
        className={cx(
          "flex-grow overflow-hidden whitespace-nowrap",
          "rounded-md rounded-r-none border border-r-0 border-neutral-300 bg-neutral-100",
          "flex p-2 text-xs text-black",
        )}
        children={code}
      />
      <button
        role="button"
        className={twMerge(
          button({ intent: copied ? "success" : "neutral" }),
          "rounded-l-none focus:ring-neutral-500/10 focus:ring-offset-1",
        )}
        onClick={e => {
          e.stopPropagation()
          clipboard.write(code)
          const button = e.target as HTMLButtonElement
          button.blur()
          setCopied(true)
        }}
        children={
          copied ?
            <>
              <IconClipboardCheck className="animate-celebrate size-5" />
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
