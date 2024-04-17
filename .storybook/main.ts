import type { StorybookConfig } from "@storybook/react-vite"
import fs from "fs"
import path from "path"

const stories = getUiDirs()
  .flat()
  .flatMap(dir => {
    return [
      {
        titlePrefix: getTitlePrefix(dir),
        directory: `${dir}/stories`,
      },
    ]
  })
  .sort((a, b) => a.titlePrefix.localeCompare(b.titlePrefix))

console.log(stories)

export default {
  stories,
  addons: [
    "@storybook/addon-links",
    { name: "@storybook/addon-essentials", options: { actions: false } },
    "@storybook/addon-interactions",
    "storybook-addon-remix-react-router",
  ],

  framework: {
    name: "@storybook/react-vite",
    options: {},
  },

  docs: {
    autodocs: "tag",
  },
} satisfies StorybookConfig

function fullPath(dir: fs.Dirent) {
  return path.join(dir.path, dir.name)
}

// recurse through all folders  and return relative paths to all directories named "ui"
function getUiDirs(dir: string = path.join(__dirname, "../app")): string[] {
  const dirs = fs.readdirSync(dir, { withFileTypes: true }).filter(dirent => dirent.isDirectory())
  const uiDirs = dirs
    .filter(dir => dir.name === "ui")
    .map(dir => path.relative(__dirname, fullPath(dir)))
  const otherDirs = dirs.filter(dir => dir.name !== "ui")
  return uiDirs.concat(otherDirs.flatMap(subDir => getUiDirs(fullPath(subDir)).sort()))
}

function getParent(dir: string) {
  return path.basename(path.dirname(dir))
}

function stripPunctuation(str: string) {
  return str.replace(/[^\w\s]/g, "")
}

function titleCase(str: string) {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

function getTitlePrefix(dir: string) {
  const parent = getParent(dir)
  const title = titleCase(stripPunctuation(parent)).replace("App", "")
  return `Components/${title}`
}
