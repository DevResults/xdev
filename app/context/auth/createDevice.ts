import * as Auth from "@localfirst/auth"
import uaParser from "ua-parser-js"
import { getDeviceName } from "./getDeviceName"

export const createDevice = (
  { userName, userId = userName }: UserInfo,
  userAgent: string = uaParser().ua,
) => {
  const deviceInfo = uaParser(userAgent)
  const deviceName = getDeviceName(userName, deviceInfo)
  const device = Auth.createDevice({ userId, deviceName, deviceInfo })
  return device
}

export type UserInfo = {
  userName: string
  userId?: string
}
