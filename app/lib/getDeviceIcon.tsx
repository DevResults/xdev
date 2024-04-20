import type { ReactNode } from "react"

export const getDeviceIcon = (deviceName: string) => {
  return isMobile(deviceName) ?
      <IconDeviceMobile />
    : getBrowserIcon(deviceName) ?? <IconDeviceDesktop />
}

const isMobile = (deviceName: string) => mobileDevices.some(d => deviceName.includes(d))

const mobileDevices = [
  "Android",
  "Bada",
  "BlackBerry",
  "Firefox",
  "iOS",
  "Joli",
  "MeeGo",
  "Mobile",
  "Palm",
  "Phone",
  "Sailfish",
  "Symbian",
  "Tablet",
  "Tizen",
]

const getMatchingIcon = (lookup: Record<string, ReactNode>) => (deviceName: string) => {
  const key = Object.keys(lookup).find(b => deviceName.toLocaleLowerCase().includes(b))
  return key ? lookup[key] : undefined
}

const getBrowserIcon = getMatchingIcon({
  chrome: <IconBrandChrome />,
  edge: <IconBrandEdge />,
  firefox: <IconBrandFirefox />,
  opera: <IconBrandOpera />,
  safari: <IconBrandSafari />,
})

const getOsIcon = getMatchingIcon({
  windows: <IconBrandWindows />,
  macos: <IconBrandFinder />,
  linux: <IconBrandQq />,
})
