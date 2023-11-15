import { UAParser } from "ua-parser-js"

export const getDeviceNameFromUA = () => {
  const { browser, os, device } = UAParser(navigator.userAgent)
  return `${device.model ?? os.name} (${browser.name})`
}
