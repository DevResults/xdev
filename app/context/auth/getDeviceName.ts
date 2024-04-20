export const getDeviceName = (deviceInfo: UAParser.IResult) => {
  const { browser, os, device } = deviceInfo
  return `${os.name ?? device.model} (${browser.name})`
}
