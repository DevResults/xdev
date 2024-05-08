export const getDeviceName = (userName: string, deviceInfo: UAParser.IResult) => {
  const { os, device, browser } = deviceInfo
  let model = device.model ?? `${os.name} (${browser.name})`
  if (model?.startsWith("iPhone")) model = "iPhone" // remove weird model numbers
  if (model?.startsWith("Macintosh")) model = "Mac"
  return model
}
