import type { LocalState } from "../types"
import { getCurrentWeek } from "./getCurrentWeek"

export const initialState: LocalState = {
  userName: "brent",
  deviceName: "laptop",
  week: getCurrentWeek(),
}
