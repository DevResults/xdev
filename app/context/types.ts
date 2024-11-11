import type { Repo } from "@automerge/automerge-repo"
import type { DeviceWithSecrets, Team, UserWithSecrets } from "@localfirst/auth"
import { type AuthProvider } from "@localfirst/auth-provider-automerge-repo"

/** If we're coming back from the auth flow, this is the information we'll have in the transition state */
export type AuthSetupInfo = JoinTeamInfo | LinkDeviceInfo | CreateTeamInfo

export type JoinTeamInfo = {
  action: "join"
  userName: string
  invitationCode: string
}

export type LinkDeviceInfo = {
  action: "link"
  userName: string
  invitationCode: string
}

export type CreateTeamInfo = {
  action: "create"
  userName: string
  teamName: string
}

/** After we use the setup info, we'll have everything we need */
export type SetupResult = {
  device: DeviceWithSecrets
  user: UserWithSecrets
  team: Team
  auth: AuthProvider
  repo: Repo
}
