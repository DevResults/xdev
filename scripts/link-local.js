import { execSync } from "child_process"
import chalk from "chalk"

const remotePackages = [
  "@localfirst/auth",
  "@localfirst/auth-provider-automerge-repo",
  "@localfirst/auth-syncserver",
  "@localfirst/crdx",
  "@localfirst/crypto",
  "@localfirst/shared",
  "@automerge/automerge-repo",
  "@automerge/automerge-repo-network-broadcastchannel",
  "@automerge/automerge-repo-network-websocket",
  "@automerge/automerge-repo-react-hooks",
  "@automerge/automerge-repo-storage-indexeddb",
  "@automerge/automerge-repo-storage-nodefs",
].join(" ")

const isUnlink = process.argv.includes("--unlink")

log(
  chalk.yellow(
    `${isUnlink ? "Unlinking from" : "Linking to"} local automerge-repo and localfirst/auth packages`,
  ),
)

run("pnpm install")
run(`pnpm ${isUnlink ? "unlink" : "link"} --global ${remotePackages}`)

function log(...lines) {
  console.log([""].concat(lines).join("\n"))
}

function run(cmd) {
  log(chalk.dim(`> ${cmd}`), "")
  execSync(cmd, { stdio: "inherit" })
}
