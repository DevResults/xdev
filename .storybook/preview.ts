import type { Preview } from "@storybook/react"
import "../app/index.css"
import "@ibm/plex/css/ibm-plex.css"
import { withRouter } from "storybook-addon-remix-react-router"

const preview: Preview = {
  decorators: [withRouter],
  parameters: {
    layout: "centered",
    controls: {
      exclude: ["children", "className", "asChild", "onSubmit"],
    },
  },
}

export default preview
