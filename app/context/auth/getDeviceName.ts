export const getDeviceName = (userName: string, deviceInfo: UAParser.IResult) => {
  const { os, device, browser } = deviceInfo
  let model = device.model ?? `${os.name} (${browser.name})`
  if (model?.startsWith("iPhone")) model = "iPhone" // remove weird model numbers
  if (model?.startsWith("Macintosh")) model = "Mac"
  // const name = capitalize(userName)
  return model // `${name}'s ${model}`
}

// const capitalize = (str: string) => str.charAt(0).toLocaleUpperCase() + str.slice(1)
