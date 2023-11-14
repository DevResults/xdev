import type { LocalState } from "../types"
import { getCurrentWeek } from "./getCurrentWeek"

export const initialState: LocalState = {
  userId: "brent",
  deviceId: "laptop",
  week: getCurrentWeek(),
}
