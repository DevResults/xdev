import type { Config } from "tailwindcss"
import tailwindAnimate from "tailwindcss-animate"
import tailwindColors from "tailwindcss/colors"

const emoji = "Segoe UI Emoji"
const mono = "IBM Plex Mono"
const sans = "IBM Plex Sans"
const condensed = "IBM Plex Sans Condensed"
const serif = "IBM Plex Serif"

const { white, black, blue, zinc, green, orange, red } = tailwindColors

const config: Config = {
  plugins: [tailwindAnimate],
  content: ["./**/*.{html,tsx,ts}"],
  theme: {
    extend: {
      fontFamily: {
        mono: [mono, emoji, "monospace"],
        sans: [sans, emoji, "sans-serif"],
        condensed: [condensed, emoji, "sans-serif"],
        serif: [serif, emoji, "serif"],
      },
      colors: withDefaults({
        primary: blue,
        neutral: zinc,
        success: green,
        warning: orange,
        danger: red,
        background: white,
        "primary-foreground": white,
        ring: blue,
        text: black,
      }),
      fontSize: {
        "2xs": "0.625rem",
      },
      fontWeight: {
        thin: "100",
        extralight: "200",
        light: "300",
        normal: "400",
        text: "450",
        medium: "500",
        semibold: "600",
        bold: "700",
      },
      rotate: {
        "-30": "-30deg",
        "-15": "-15deg",
        15: "15deg",
        30: "30deg",
      },
      keyframes: {
        shake: {
          "10%, 90%": { transform: "translate3d(-1px, 0, 0)" },
          "20%, 80%": { transform: "translate3d(2px, 0, 0)" },
          "30%, 50%, 70%": { transform: "translate3d(-3px, 0, 0)" },
          "40%, 60%": { transform: "translate3d(3px, 0, 0)" },
        },

        celebrate: {
          "0%,100%": {
            outline: "4px dotted transparent",
            borderRadius: "100%",
          },
          "0%": {},
          "25%": {
            outline: "4px dotted white",
            transform: "scale(.8) rotate(-30deg)",
            outlineOpacity: "0",
          },
          "50%": {},
          "75%": {
            transform: "scale(1.4) rotate(0deg)",
            outlineOffset: ".5em",
          },
          "100%": {
            transform: "rotate(0deg)",
          },
        },
      },

      animation: {
        shake: "500ms shake",

        /** use for icons in a button confirming an action, e.g. checkmark on a `Copy` button */
        celebrate: "200ms celebrate linear",
      },
    },
  },
}

export default config

function omitDeprecated(colors: ColorDefinition) {
  const deprecated = new Set(["lightBlue", "warmGray", "trueGray", "coolGray", "blueGray"])

  return Object.fromEntries(
    Object.keys(colors)
      .filter(key => !deprecated.has(key))
      .map(key => [key, colors[key]]),
  )
}

function withDefaults(colors: ColorDefinition) {
  return Object.fromEntries(
    Object.entries(colors).map(([key, value]) => [
      key,
      typeof value === "string" || !(500 in value) ? value : { ...value, DEFAULT: value[500] },
    ]),
  )
}

type ColorDefinition = {
  [key: string | number]: string | ColorDefinition
}
