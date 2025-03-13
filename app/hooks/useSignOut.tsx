import { useLocalState } from "hooks/useLocalState"
import { type Client, useClient } from "@dxos/react-client"

export const useSignOut = () => {
  const localState = useLocalState()
  const client = useClient() as Client

  return async () => {
    // clear user, device, team from local storage / halo
    localState.reset()
    await client.reset()
  }
}
