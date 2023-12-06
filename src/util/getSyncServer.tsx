import process from "node:process"

export const getSyncServerUrl = () => {
  const protocol = window.location.protocol
  return `${protocol}//${getSyncServerDomain()}${getSyncServerPort()}`
}

export const getSyncServerDomain = () => {
  // TODO: get this from an env variable or something
  return process.env.NODE_ENV === "production" ?
      "sync.xdev.devresults.com"
    : window.location.hostname
}

export const getSyncServerPort = () => {
  if (process.env.NODE_ENV === "production") {
    // TODO: get this from an env variable or something
    return ""
  }

  return window.location.port ? ":3030" : ""
}

export const getSyncServerWebsocketUrl = () => {
  const protocol = window.location.protocol.replace("http", "ws")
  return `${protocol}//${getSyncServerDomain()}${getSyncServerPort()}`
}
