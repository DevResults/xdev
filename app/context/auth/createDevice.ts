import { UAParser } from "ua-parser-js"
import { getDeviceName } from "./getDeviceName"

export const createDevice = (userId: string) => {
  const deviceInfo = UAParser()
  const deviceName = getDeviceName(deviceInfo)
  const device = Auth.createDevice({ userId, deviceName, deviceInfo })
  return device
}
