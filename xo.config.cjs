const OFF = 0
const WARN = 1
const ERROR = 2
const NEVER = "never"
const ALWAYS = "always"

module.exports = {
  // use existing prettier config
  prettier: true,

  ignore: ["*.cjs", "*.js"],

  rules: {
    "capitalized-comments": OFF,
    "n/file-extension-in-import": OFF, // duplicate of import/extensions
    "import/extensions": [ERROR, NEVER, { ".json": ALWAYS, ".css": ALWAYS }],
    "unicorn/prevent-abbreviations": OFF, // gets mad about "numLikes"
    "unicorn/filename-case": [
      ERROR,
      { cases: { camelCase: true, pascalCase: true } },
    ],
    "@typescript-eslint/no-empty-function": OFF,
    "@typescript-eslint/naming-convention": [
      ERROR,
      {
        selector: "variable",
        format: ["camelCase", "PascalCase", "UPPER_CASE"],
      },
    ],
    "unicorn/no-array-reduce": OFF,
    "@typescript-eslint/unified-signatures": OFF,
    "@typescript-eslint/no-implicit-any-catch": OFF, // deprecated
  },

  overrides: [],
}
