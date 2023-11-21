import * as Auth from "@localfirst/auth"
import { getDeviceNameFromUA } from "./getDeviceNameFromUA"

export const createDevice = (user: Auth.User) => {
  const deviceName = getDeviceNameFromUA()
  const device = Auth.createDevice(user.userId, deviceName)
  return device
}
