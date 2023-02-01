import type { LocalState } from "../types"
import { useLocalStorage } from "./useLocalStorage.js"

const KEY = "localState"
const INITIAL_VALUE = {} as LocalState

export const useLocalState = () => useLocalStorage(KEY, INITIAL_VALUE)
