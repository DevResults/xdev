import { configureStore } from "@reduxjs/toolkit"
import type { LocalState } from "../types.js"
import { reducer } from "./reducer.js"

const KEY = "reduxLocalState"
const INITIAL_STATE = {} as LocalState

// Load the state from local storage
const serializedState = window.localStorage.getItem(KEY)
const preloadedState = serializedState
  ? JSON.parse(serializedState)
  : INITIAL_STATE

export const store = configureStore<LocalState>({ reducer, preloadedState })

// Save the state to local storage when it changes
store.subscribe(() => {
  const serializedState = JSON.stringify(store.getState())
  localStorage.setItem(KEY, serializedState)
})
