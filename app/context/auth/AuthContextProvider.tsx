import { RepoContext } from "@automerge/automerge-repo-react-hooks"
import type * as Auth from "@localfirst/auth"
import { type AuthProvider } from "@localfirst/auth-provider-automerge-repo"
import { useNavigate } from "@remix-run/react"
import { initializeAuthRepo } from "context/auth/initializeAuthRepo"
import { useLocalState } from "hooks/useLocalState"
import { assert } from "lib/assert"
import { createContext, useEffect, useState } from "react"
import { type AuthState } from "types/types"
import { Loading } from "ui/Loading"
import { type Repo } from "./Repo"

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
  const { user, device, shareId, signOut } = useLocalState()

  // Internal component state
  const [state, setState] = useState<{ team: Auth.Team; auth: AuthProvider; repo: Repo }>()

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
        void initializeAuthRepo({ user, device }).then(({ auth, repo }) => {
          // Get the team from the auth provider (which will have loaded it from storage).
          const team = auth.getTeam(shareId)
          // Now we have everything we need
          setState({ team, auth, repo })
        })
        break
      }
    }
  }, [])

  const signOutIfNotAMember = (team: Auth.Team) => {
    if (user && team.memberWasRemoved(user.userId)) {
      // we've been removed.. so sign out

      // remove our user & device info from local storage
      signOut()

      // nuke indexeddb
      indexedDB.deleteDatabase("xdev")
      indexedDB.deleteDatabase("automerge")

      navigate("/")
    }
  }

  // hooks ↑

  if (device && user && state) {
    const { team, auth, repo } = state

    signOutIfNotAMember(team)
    team.on("updated", () => {
      signOutIfNotAMember(team)
    })
    return (
      <RepoContext.Provider value={repo}>
        <AuthContext.Provider value={{ device, user, team, auth }}>{children}</AuthContext.Provider>
      </RepoContext.Provider>
    )
  }

  return <Loading />
}

export const AuthContext = createContext<AuthState | undefined>(undefined)
