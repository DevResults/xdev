import { createSlice, PayloadAction } from "@reduxjs/toolkit"

import { LocalState } from "../types.js"

const initialState: LocalState = {}

const slice = createSlice({
  name: "reducer",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ userId: string }>) => {
      state.userId = action.payload.userId
    },
    logout: state => {
      state.userId = undefined
    },
  },
})

export const { reducer } = slice
export const { login, logout } = slice.actions
