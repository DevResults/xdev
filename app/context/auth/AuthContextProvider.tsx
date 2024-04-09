import { type Repo } from "./Repo"
import { RepoContext } from "@automerge/automerge-repo-react-hooks"
import { type AuthProvider } from "@localfirst/auth-provider-automerge-repo"
import { type Location } from "@remix-run/react"
import { getRootDocumentIdFromTeam } from "context/auth/getRootDocumentIdFromTeam"
import { initializeAuthRepo } from "context/auth/initializeAuthRepo"
import { useLocalState } from "hooks/useLocalState"
import { assert } from "lib/assert"
import { AuthState } from "types/types"
import { Loading } from "ui/Loading"
import { AuthSetupInfo, SetupResult } from "./types"

/**
 * This provider wraps the entire app. We can be in three possible scenarios when we load:
 *
 * (A) FIRST LOAD
 *     This is the very first load on first use. In this case, we need to start the auth flow by
 *     redirecting to another route.
 *
 * (B) COMPLETING AUTH FLOW
 *     We've just gone through the auth flow and we've been redirected back here. We'll know this is
 *     the case because the auth routes will use Remix's location state to pass back some setup info
 *     (e.g. a team name if we're creating a team, or an invitation code if we're joining a team),
 *     which will allow us to instantiate the user, device, team, auth provider, and repo.
 *
 * (C) ALREADY AUTHENTICATED
 *     We've used the app before. We'll know this is the case because we'll have a user & device in
 *     local storage. We can use these to instantiate the auth provider and the repo, each of which
 *     will have their own stuff in indexedDb.
 */
export function AuthContextProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate()

  // Persisted state
  const { user, device, shareId } = useLocalState()

  // Internal component state
  const [state, setState] = useState<{ team: Team; auth: AuthProvider; repo: Repo }>()

  // On first render, check local storage for persisted state
  useEffect(() => {
    const scenario = device ? "ALREADY_AUTHENTICATED" : "FIRST_LOAD"

    console.log("AuthContextProvider", scenario)

    switch (scenario) {
      case "FIRST_LOAD": {
        // start the auth flow
        navigate("/auth/begin")
        break
      }
      case "ALREADY_AUTHENTICATED": {
        assert(device)
        assert(shareId)
        // Initialize automerge repo with the auth provider
        initializeAuthRepo({ user, device }).then(({ auth, repo }) => {
          // Get the team from the auth provider (which will have loaded it from storage).
          const team = auth.getTeam(shareId)
          // Now we have everything we need
          setState({ team, auth, repo })
        })
        break
      }
    }
  }, [])

  // hooks ↑

  if (device && user && state) {
    const { team, auth, repo } = state
    return (
      <RepoContext.Provider value={repo}>
        <AuthContext.Provider value={{ device, user, team, auth }}>{children}</AuthContext.Provider>
      </RepoContext.Provider>
    )
  } else return <Loading />
}

export const AuthContext = createContext<AuthState | undefined>(undefined)
