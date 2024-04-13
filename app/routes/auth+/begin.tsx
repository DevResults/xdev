import { useLocalState } from "hooks/useLocalState"
import { Munge } from "ui/Munge"
import { button } from "ui/cva/button"

export default function UserName() {
  const { updateLocalState } = useLocalState()
  const [userName, setUserName] = useState<string>("")
  const navigate = useNavigate()

  const onSubmit = (e: React.SyntheticEvent) => {
    e.preventDefault()
    if (userName === undefined || userName.length === 0) return
    updateLocalState({ userName })
    navigate("/auth/setup")
  }

  return (
    <form className="flex flex-col space-y-4 p-4" onSubmit={onSubmit} autoComplete="off">
      <h2 className="">Welcome to XDev!</h2>

      {/* munged label, id, etc to keep 1password away */}
      <label htmlFor="üsername" className="block text-sm font-medium leading-6 text-gray-900">
        Enter your <Munge>name</Munge> to get started
      </label>

      <div className="flex gap-x-4">
        <input
          id="üsername"
          name="üsername"
          type="text"
          autoComplete="off"
          required
          autoFocus={true}
          value={userName}
          onChange={e => setUserName(e.target.value)}
          className="textbox-auth"
        />
        <button
          type="submit"
          className={cx(button({ intent: "primary" }), "justify-center sm:justify-stretch")}
        >
          Continue
        </button>
      </div>
    </form>
  )
}
