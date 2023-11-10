import { createContext, useEffect, useState } from "react"
import { LocalFirstAuthProvider } from "@automerge/automerge-repo-auth-localfirst"
import { IndexedDBStorageAdapter } from "@automerge/automerge-repo-storage-indexeddb"
import * as Auth from "@localfirst/auth"

import { AuthContextPayload, AuthState } from "../types"

export const authContext = createContext<AuthContextPayload>(undefined)

export const AuthProvider = ({ userId, deviceId, children }: Props) => {
  const [authState, setAuthState] = useState<AuthState>({
    userId,
    userName: userId,
    deviceName: deviceId,
  })

  useEffect(() => {
    // init auth objects if we don't have them yet
    if (authState.user === undefined) {
      // create user and device
      const user = Auth.createUser(userId)
      const device = Auth.createDevice(userId, deviceId)

      // Create authProvider
      const storage = new IndexedDBStorageAdapter()
      const authProvider = new LocalFirstAuthProvider({ user, device, storage })

      setAuthState(prev => ({
        ...prev,
        user,
        device,
        authProvider,
      }))
    }
  }, [authState])

  return (
    <authContext.Provider value={[authState, setAuthState]}>
      {children}
    </authContext.Provider>
  )
}

type Props = {
  userId: string
  deviceId: string
  children: React.ReactNode
}
