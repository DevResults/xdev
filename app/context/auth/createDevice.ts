import UAParser from "ua-parser-js"
import { getDeviceName } from "./getDeviceName"

export const createDevice = (
  { userName, userId = userName }: UserInfo,
  userAgent: string = UAParser().ua,
) => {
  const deviceInfo = UAParser(userAgent)
  const deviceName = getDeviceName(userName, deviceInfo)
  const device = Auth.createDevice({ userId, deviceName, deviceInfo })
  return device
}

interface UserInfo {
  userName: string
  userId?: string
}
