const isDev = !import.meta.env.PROD
const devPort = (import.meta.env.VITE_SYNC_SERVER_PORT as string) ?? "3030"
console.log("devPort", devPort)

const httpProtocol = isDev ? "http:" : "https:"
const wsProtocol = isDev ? "ws:" : "wss:"

export const host = isDev ? "localhost" : "sync.xdev.devresults.com"
export const port = isDev ? `:${devPort}` : ""
export const url = `${httpProtocol}//${host}${port}`
export const wsUrl = `${wsProtocol}//${host}${port}`
