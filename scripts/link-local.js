import chalk from "chalk"
import { execSync } from "child_process"
import { rmSync } from "fs"
import { parseArgs } from "node:util"
import { dirname, join } from "path"
import { exit } from "process"
import { fileURLToPath } from "url"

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
]

const args = parseArgs({
  options: { unlink: { type: "boolean" }, include: { type: "string", multiple: true } },
})

const { unlink: isUnlink, include } = args.values
const packagesToChange =
  include ?
    remotePackages.filter(packageName =>
      include.some(includeString => packageName.includes(includeString)),
    )
  : remotePackages

if (packagesToChange.length === 0) {
  log(chalk.yellow("No packages to change... is your 'include' correct?"), "")
  exit(1)
}

log(
  chalk.yellow(
    `${isUnlink ? "Unlinking from" : "Linking to"} local automerge-repo and localfirst/auth packages:`,
    ...packagesToChange,
  ),
)

run("pnpm install")
run(`pnpm ${isUnlink ? "unlink" : "link"} --global ${packagesToChange.join(" ")}`)

// wipe the vite cache so it looks for the newly linked/unlinked dependencies
const __filename = fileURLToPath(import.meta.url)
try {
  rmSync(join(dirname(__filename), "..", "node_modules", ".vite"), { recursive: true })
} catch {
  // ignore errors
}

function log(...lines) {
  console.log([""].concat(lines).join("\n"))
}

function run(cmd) {
  log(chalk.dim(`> ${cmd}`), "")
  execSync(cmd, { stdio: "inherit" })
}
