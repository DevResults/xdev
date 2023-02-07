const OFF = 0
const WARN = 1
const ERROR = 2
const NEVER = "never"
const ALWAYS = "always"

module.exports = {
  // use existing prettier config
  prettier: true,

  // not bothering with config files & scripts for now
  ignore: ["*.cjs", "*.js"],

  rules: {
    // DISABLED RULES

    "@typescript-eslint/no-empty-function": OFF, // don't see the problem
    "@typescript-eslint/no-implicit-any-catch": OFF, // deprecated
    "capitalized-comments": OFF, // case in point this comment
    "n/file-extension-in-import": OFF, // duplicate of import/extensions
    "unicorn/no-array-reduce": OFF, // sometimes I like to reduce
    "unicorn/prevent-abbreviations": OFF, // gets mad about "numLikes" etc.

    // MODIFIED RULES

    // default is camelCase only. We want PascalCase for React components, and UPPER_CASE for constants.
    "@typescript-eslint/naming-convention": [
      ERROR,
      {
        selector: "variable",
        format: ["camelCase", "PascalCase", "UPPER_CASE"],
      },
    ],

    // default is to always require extensions in imports. We don't want them for .js imports,
    // but we do for everything else
    "import/extensions": [ERROR, NEVER, { ".json": ALWAYS, ".css": ALWAYS }],

    // default is kebabCase
    "unicorn/filename-case": [
      ERROR,
      { cases: { camelCase: true, pascalCase: true } },
    ],
  },

  overrides: [],
}
