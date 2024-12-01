const sections = [
  "getting-started",
  "error-management",
  "requirements-management",
  "data-types",
  "schema",
]

const docsRoot = "/Users/herbcaudill/Code/Effect-TS/website/content/src/content/docs/docs/"

import fs from "fs"
import path from "path"

// read all mdx files in the given sections
const docs = sections.flatMap(section => {
  const dir = fs.readdirSync(path.join(docsRoot, section))
  const content = dir
    .filter(file => file.endsWith(".mdx"))
    .map(file => fs.readFileSync(path.join(docsRoot, section, file), "utf-8"))

  return ["#" + section, ...content]
})

// write the content to .copilotcontext
fs.writeFileSync(".copilotcontext", docs.join("\n"))
