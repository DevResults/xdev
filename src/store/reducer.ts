import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

import { initialState } from "./initialState"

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
    },

    logout(state) {
      state.deviceName = undefined
      state.userName = undefined
      // TODO: clear all auth state
    },
  },
})

export const { reducer, actions } = slice
