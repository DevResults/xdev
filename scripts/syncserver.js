/**
 * Copy-and-pasted from automerge-repo-sync-server since it's not published to npm yet.
 * Updated to also serve the built app, so that we can deploy in a single spot
 */

import fs from "fs"
import express from "express"
import { resolve } from "path"
import { WebSocketServer } from "ws"
import { Repo } from "@automerge/automerge-repo"
import { NodeWSServerAdapter } from "@automerge/automerge-repo-network-websocket"
import { NodeFSStorageAdapter } from "@automerge/automerge-repo-storage-nodefs"
import os from "os"

const dir = ".dev-sync-server-data"

// in development, clear stored data on startup
if (process.env.NODE_ENV === "development")
  fs.rmSync(dir, { force: true, recursive: true })

if (!fs.existsSync(dir)) fs.mkdirSync(dir)

var hostname = os.hostname()

const wsServer = new WebSocketServer({ noServer: true })
const PORT = process.env.PORT || 3030
const app = express()
app.use(express.static("dist"))

const config = {
  network: [new NodeWSServerAdapter(wsServer)],
  storage: new NodeFSStorageAdapter(dir),
  peerId: `sync-server-${hostname}`,

  // Since this is a server, we don't share generously — meaning we only sync documents they already
  // know about and can ask for by ID.
  sharePolicy: async peerId => false,
}
const serverRepo = new Repo(config)

if (!fs.existsSync("dist/index.html")) {
  // No app to serve so just send back a message that the sync server is up
  app.get("*", (_req, res) => {
    res.send("👍 automerge-repo-sync-server is running")
  })
} else {
  // Serve static files from the assets folder
  app.use(express.static(resolve("dist", "assets")))

  // The "catchall" handler: for any request that doesn't
  // match our assets send our app index.html file.
  app.get("*", (_req, res) => {
    res.sendFile(resolve("dist", "index.html"))
  })
}

const server = app.listen(PORT, () => {
  console.log(`sync server listening on ${PORT}`)
})

server.on("upgrade", (request, socket, head) => {
  wsServer.handleUpgrade(request, socket, head, socket => {
    wsServer.emit("connection", socket, request)
  })
})
