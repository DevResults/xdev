export const getSyncServerUrl = () => {
  const protocol = window.location.protocol
  return `${protocol}//${getSyncServerDomain()}${getSyncServerPort()}`
}

export const getSyncServerDomain = () => {
  if (process.env.NODE_ENV === "production") {
    // TODO: get this from an env variable or something
    return "sync.xdev.devresults.com"
  } else {
    return window.location.hostname
  }
}
export const getSyncServerPort = () => {
  if (process.env.NODE_ENV === "production") {
    // TODO: get this from an env variable or something
    return ""
  } else {
    return window.location.port ? ":3030" : ""
  }
}

export const getSyncServerWebsocketUrl = () => {
  const protocol = window.location.protocol.replace("http", "ws")
  return `${protocol}//${getSyncServerDomain()}${getSyncServerPort()}`
}
