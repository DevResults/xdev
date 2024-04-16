import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@ui/form"
import { Input } from "@ui/input"
import { useForm, type SubmitHandler } from "react-hook-form"
import { Spinner } from "ui/Spinner"
import { z } from "zod"

export function InvitationForm({
  heading,
  description,
  invitationCode,
  readOnly = false,
  onSubmit,
  error: _error,
}: Props) {
  const [error, setError] = useState<string | undefined>(_error)
  const form = useForm<Schema>({
    resolver: zodResolver(schema),
    defaultValues: { invitationCode },
  })
  const { formState } = form

  return (
    <Card className="w-[30em]">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(async data => {
            try {
              await onSubmit(data)
            } catch (error: any) {
              setError(error.message)
            }
          })}
        >
          <CardHeader>
            <CardTitle>{heading}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="invitationCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Invitation code</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input
                        autoFocus
                        {...field}
                        className={cx({ "animate-shake": !!error })}
                        disabled={readOnly}
                        readOnly={readOnly}
                      />
                      <IconExclamationCircle
                        className={cx([
                          "absolute right-2 top-2 size-6 text-red-500",
                          { hidden: !error },
                        ])}
                      />
                    </div>
                  </FormControl>
                  <FormMessage>{error}</FormMessage>
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button
              type="submit"
              intent="primary"
              size="md"
              className="grow justify-center"
              disabled={formState.isSubmitting}
            >
              {formState.isSubmitting ?
                <>
                  <Spinner onDark className="mr-2" />
                  Connecting...
                </>
              : "Join team"}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  )
}

const schema = z.object({
  invitationCode: z
    .string()
    .trim()
    .min(8, { message: "Code must be at least 8 characters." })
    .regex(/^[a-zA-Z0-9]+$/, { message: "An invitation code can only have letters and numbers." }),
})
type Schema = z.infer<typeof schema>

type Props = {
  heading: React.ReactNode
  description?: React.ReactNode
  invitationCode?: string
  readOnly?: boolean
  onSubmit: SubmitHandler<Schema>
  error?: string
}
