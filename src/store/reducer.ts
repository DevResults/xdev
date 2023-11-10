import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

import { initialState } from "./initialState"

const slice = createSlice({
  name: "reducer",
  initialState,
  reducers: {
    createUserWithDevice(
      state,
      action: PayloadAction<{ deviceId: string; userId: string }>
    ) {
      state.deviceId = action.payload.deviceId
      state.userId = action.payload.userId
    },

    logout(state) {
      state.userId = undefined
      state.deviceId = undefined
    },
  },
})

export const { reducer, actions } = slice
