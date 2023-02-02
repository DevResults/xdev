import { LocalDate } from "@js-joda/core"
import { createSlice, PayloadAction } from "@reduxjs/toolkit"

import { initialState } from "./initialState.js"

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
    setWeek: (state, action: PayloadAction<{ start: string }>) => {
      const { start } = action.payload
      const end = LocalDate.parse(start).plusDays(6).toString()
      state.week = { start, end }
    },
  },
})

export const { reducer, actions } = slice
