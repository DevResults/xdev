import { createSlice, type PayloadAction } from "@reduxjs/toolkit"

import { initialState } from "./initialState"

const slice = createSlice({
  name: "reducer",
  initialState,
  reducers: {
    login(state, action: PayloadAction<{ userId: string }>) {
      state.userId = action.payload.userId
    },

    logout(state) {
      state.userId = undefined
    },
  },
})

export const { reducer, actions } = slice
