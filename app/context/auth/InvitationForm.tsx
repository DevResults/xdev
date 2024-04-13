import { button } from "ui/cva/button"

export function InvitationForm({ heading, onSubmit, error }: Props) {
  const params = useParams()

  const [invitationCode, setInvitationCode] = useState(params["*"] ?? "")

  // hooks ↑

  return (
    <form
      className={cx(["flex flex-col space-y-4", { "animate-shake": error !== undefined }])}
      onSubmit={async e => {
        e.preventDefault()
        if (!invitationCode || invitationCode.length === 0) return
        onSubmit(invitationCode)
      }}
    >
      <h3 className="text-lg font-bold">{heading}</h3>
      <p>
        <label htmlFor="invitationCode">Enter your invitation code</label>
      </p>
      <div className="flex flex-row space-x-2 space-y-0">
        <input
          type="text"
          className="textbox-auth max-w-[12em]"
          id="invitationCode"
          name="invitationCode"
          autoFocus
          autoComplete="off"
          value={invitationCode}
          onChange={e => {
            setInvitationCode(e.target.value)
          }}
        />
        <button
          type="submit"
          className={cx(button({ intent: "primary" }), "justify-center sm:justify-stretch")}
        >
          Join team
        </button>
      </div>
      {true ?
        <div>
          <span className="rounded bg-warning-500 px-4 py-2 text-sm text-white">{error}</span>
        </div>
      : null}
    </form>
  )
}

type Props = {
  heading: string
  onSubmit: (invitationCode: string) => void
  error?: string
}
