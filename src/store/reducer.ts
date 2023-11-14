import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

import { initialState } from "./initialState"
import { AuthState } from "../types"

const slice = createSlice({
  name: "reducer",
  initialState,
  reducers: {
    createUserWithDevice(
      state,
      action: PayloadAction<{ deviceName: string; userName: string }>
    ) {
      state.deviceName = action.payload.deviceName
      state.userName = action.payload.userName
    },

    saveAuthData(state, action: PayloadAction<AuthState>) {
      state.userId = action.payload.user?.userId
      state.teamGraph = action.payload.team?.save()
      state.teamKeys = action.payload.team?.teamKeyring()
    },

    logout(state) {
      state.deviceName = undefined
      state.userName = undefined
      // TODO: clear all auth state
    },
  },
})

export const { reducer, actions } = slice
