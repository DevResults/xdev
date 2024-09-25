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
 * This provider wraps all private routes of the app. We can be in two possible scenarios when we load:
 *
 * (A) FIRST LOAD
 *     This is the very first load on first use. In this case, we need to start the auth flow by
 *     redirecting to another route.
 *
 * (B) ALREADY AUTHENTICATED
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

  // hooks ↑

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

  if (device && user && state) {
    const { team, auth, repo } = state

    signOutIfNotAMember(team)
    team.on("updated", () => {
      signOutIfNotAMember(team)
    })
    return (
      // @ts-expect-error: Complains that `#private` is missing from `Repo`.
      // The error goes away with an upgrade to latest `automerge-repo` but that has its own problems to sort out later
      <RepoContext.Provider value={repo}>
        <AuthContext.Provider value={{ device, user, team, auth }}>{children}</AuthContext.Provider>
      </RepoContext.Provider>
    )
  }

  return <Loading />
}

export const AuthContext = createContext<AuthState | undefined>(undefined)
