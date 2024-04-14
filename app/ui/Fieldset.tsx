import * as Headless from "@headlessui/react"

export function Fieldset({ className, ...props }: { disabled?: boolean } & Headless.FieldsetProps) {
  return (
    <Headless.Fieldset
      {...props}
      className={cx(className, "[&>*+[data-slot=control]]:mt-6 [&>[data-slot=text]]:mt-1")}
    />
  )
}

export function Legend({ ...props }: Headless.LegendProps) {
  return (
    <Headless.Legend
      {...props}
      data-slot="legend"
      className={cx(
        props.className,
        "text-base/6 font-semibold text-zinc-950 data-[disabled]:opacity-50 sm:text-sm/6 dark:text-white",
      )}
    />
  )
}

export function FieldGroup({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  return <div {...props} data-slot="control" className={cx(className, "space-y-8")} />
}

export function Field({ className, ...props }: Headless.FieldProps) {
  return (
    <Headless.Field
      className={cx(
        className,
        "[&>[data-slot=label]+[data-slot=control]]:mt-3",
        "[&>[data-slot=label]+[data-slot=description]]:mt-1",
        "[&>[data-slot=description]+[data-slot=control]]:mt-3",
        "[&>[data-slot=control]+[data-slot=description]]:mt-3",
        "[&>[data-slot=control]+[data-slot=error]]:mt-3",
        "[&>[data-slot=label]]:font-medium",
      )}
      {...props}
    />
  )
}

export function Label({ className, ...props }: { className?: string } & Headless.LabelProps) {
  return (
    <Headless.Label
      {...props}
      data-slot="label"
      className={cx(
        className,
        "select-none text-base/6 text-zinc-950 data-[disabled]:opacity-50 sm:text-sm/6 dark:text-white",
      )}
    />
  )
}

export function Description({
  className,
  disabled,
  ...props
}: { className?: string; disabled?: boolean } & Headless.DescriptionProps) {
  return (
    <Headless.Description
      {...props}
      data-slot="description"
      className={cx(
        className,
        "text-base/6 text-zinc-500 data-[disabled]:opacity-50 sm:text-sm/6 dark:text-zinc-400",
      )}
    />
  )
}

export function ErrorMessage({
  className,
  disabled,
  ...props
}: { className?: string; disabled?: boolean } & Headless.DescriptionProps) {
  return (
    <Headless.Description
      {...props}
      data-slot="error"
      className={cx(
        className,
        "text-base/6 text-danger-600 data-[disabled]:opacity-50 sm:text-sm/6 dark:text-danger-500",
      )}
    />
  )
}
